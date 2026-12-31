const SpriteStore = (() => {
    const dbName = "sprite-tracker-web";
    const dbVersion = 1;
    const profilesStore = "profiles";
    const settingsStore = "settings";
    const startupStorageKey = "sprite-tracker-startup-profile";
    const profileBackupKey = "sprite-tracker-profile-backups";

    function openDb(){
        return new Promise((resolve,reject)=>{
            const request = indexedDB.open(dbName,dbVersion);
            request.onupgradeneeded = () => {
                const db = request.result;
                if(!db.objectStoreNames.contains(profilesStore)){
                    db.createObjectStore(profilesStore,{keyPath:"profileName"});
                }
                if(!db.objectStoreNames.contains(settingsStore)){
                    db.createObjectStore(settingsStore,{keyPath:"key"});
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async function withStore(storeName,mode,callback){
        const db = await openDb();
        return new Promise((resolve,reject)=>{
            const tx = db.transaction(storeName,mode);
            const store = tx.objectStore(storeName);
            const result = callback(store);
            tx.oncomplete = () => resolve(result);
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error);
        }).finally(()=>db.close());
    }

    function requestToPromise(request){
        return new Promise((resolve,reject)=>{
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    function readProfileBackups(){
        try{
            return JSON.parse(localStorage.getItem(profileBackupKey) || "{}");
        }
        catch(error){
            console.warn(error);
            return {};
        }
    }

    function writeProfileBackups(backups){
        try{
            localStorage.setItem(profileBackupKey,JSON.stringify(backups));
        }
        catch(error){
            console.warn(error);
        }
    }

    function getBackupProfile(name){
        return readProfileBackups()[name] || null;
    }

    function setBackupProfile(profile){
        if(!profile?.profileName){
            return;
        }
        const backups = readProfileBackups();
        backups[profile.profileName] = profile;
        writeProfileBackups(backups);
    }

    function deleteBackupProfile(name){
        const backups = readProfileBackups();
        delete backups[name];
        writeProfileBackups(backups);
    }

    function normalizeProfile(profile){
        const now = new Date().toISOString();
        const normalized = {
            profileName:String(profile.profileName || "Imported Profile").trim(),
            created:profile.created || now,
            lastOpened:now,
            version:APP_VERSION,
            activeSeasonId:profile.activeSeasonId || "infinite",
            seasons:profile.seasons || {},
            lobbyHacks:profile.lobbyHacks || {},
            sprites:profile.sprites || {},
            disabledSprites:profile.disabledSprites || {},
            infiniteReturnsArchived:profile.infiniteReturnsArchived === true
        };
        if(!normalized.infiniteReturnsArchived){
            const source = normalized.seasons.infinite;
            const ranks = {"not-found":0,found:1,mastered:2};
            const returning = {water:"water",ghost:"ghost","peeky-peely":"peely",air:"air",seven:"seven",aura:"aura","zero-point":"zero-point"};
            const archiveProgress = ()=>normalized.seasons["runners-archive"] ||= {
                sprites:{},disabledSprites:{},disabledFamilies:{},disabledVariants:{}
            };
            if(source){
                Object.entries(returning).forEach(([current,legacy])=>{
                    VARIANTS.forEach(variant=>{
                        const sourceId = `infinite-${current}-${variant.id === "normal" ? "base" : variant.id}`;
                        const targetId = `legacy-${legacy}-${variant.id}`;
                        const progress = source.sprites?.[sourceId];
                        if(Object.hasOwn(ranks,progress)){
                            const states = archiveProgress().sprites ||= {};
                            if(states[targetId] === undefined || ranks[progress] > (ranks[states[targetId]] || 0)){
                                states[targetId] = progress;
                            }
                        }
                        if(Object.hasOwn(source.disabledSprites || {},sourceId)){
                            const disabled = archiveProgress().disabledSprites ||= {};
                            if(disabled[targetId] === undefined){
                                disabled[targetId] = source.disabledSprites[sourceId];
                            }
                        }
                    });
                    if(Object.hasOwn(source.disabledFamilies || {},current)){
                        const disabled = archiveProgress().disabledFamilies ||= {};
                        if(disabled[legacy] === undefined){
                            disabled[legacy] = source.disabledFamilies[current];
                        }
                    }
                });
            }
            normalized.infiniteReturnsArchived = true;
        }
        return normalized;
    }

    async function getProfile(name){
        const backup = getBackupProfile(name);
        try{
            const profile = await withStore(profilesStore,"readonly",store=>
                requestToPromise(store.get(name))
            );
            if(!profile){
                return backup;
            }
            if(!backup){
                return profile;
            }
            const profileTime = Date.parse(profile.lastOpened || profile.created || "") || 0;
            const backupTime = Date.parse(backup.lastOpened || backup.created || "") || 0;
            return backupTime > profileTime ? backup : profile;
        }
        catch(error){
            console.warn(error);
            return backup;
        }
    }

    async function createProfile(name){
        const profileName = String(name).trim();
        if(!profileName){
            throw new Error("Profile name is required.");
        }
        if(await getProfile(profileName)){
            throw new Error("Profile already exists.");
        }
        const profile = normalizeProfile({profileName});
        await saveProfile(profile);
        return profile;
    }

    function saveProfileBackup(profile){
        const normalized = normalizeProfile(profile);
        setBackupProfile(normalized);
        return normalized;
    }

    async function saveProfileToDatabase(profile){
        const normalized = normalizeProfile(profile);
        try{
            await withStore(profilesStore,"readwrite",store=>{
                store.put(normalized);
            });
        }
        catch(error){
            console.warn(error);
        }
        return normalized;
    }

    async function saveProfile(profile){
        const normalized = saveProfileBackup(profile);
        await saveProfileToDatabase(normalized);
        return normalized;
    }

    async function openProfile(name){
        const profile = await getProfile(name);
        if(!profile){
            throw new Error("Profile not found.");
        }
        profile.lastOpened = new Date().toISOString();
        await saveProfile(profile);
        return normalizeProfile(profile);
    }

    async function deleteProfile(name){
        try{
            await withStore(profilesStore,"readwrite",store=>{
                store.delete(name);
            });
        }
        catch(error){
            console.warn(error);
        }
        deleteBackupProfile(name);
        const startup = await getStartupProfile();
        if(startup === name){
            await setStartupProfile(null);
        }
    }

    async function renameProfile(oldName,newName){
        const profileName = String(newName).trim();
        if(!profileName){
            throw new Error("Profile name is required.");
        }
        if(await getProfile(profileName)){
            throw new Error("Profile already exists.");
        }
        const startup = await getStartupProfile();
        const profile = await openProfile(oldName);
        profile.profileName = profileName;
        await saveProfile(profile);
        await deleteProfile(oldName);
        if(startup === oldName){
            await setStartupProfile(profileName);
        }
        return profile;
    }

    async function getProfiles(){
        const backupKeys = Object.keys(readProfileBackups());
        let keys = [];
        try{
            keys = await withStore(profilesStore,"readonly",store=>
                requestToPromise(store.getAllKeys())
            );
        }
        catch(error){
            console.warn(error);
        }
        return [...new Set([...keys,...backupKeys])]
            .sort((a,b)=>a.localeCompare(b));
    }

    async function getMostRecentProfileName(){
        const backupProfiles = Object.values(readProfileBackups());
        let profiles = [];
        try{
            profiles = await withStore(profilesStore,"readonly",store=>
                requestToPromise(store.getAll())
            );
        }
        catch(error){
            console.warn(error);
        }
        const mostRecent = profiles
            .concat(backupProfiles)
            .filter(profile=>profile?.profileName)
            .sort((a,b)=>{
                const bTime = Date.parse(b.lastOpened || b.created || "") || 0;
                const aTime = Date.parse(a.lastOpened || a.created || "") || 0;
                return bTime - aTime;
            })[0];
        return mostRecent?.profileName || null;
    }

    async function getStartupProfile(){
        let setting = null;
        try{
            setting = await withStore(settingsStore,"readonly",store=>
                requestToPromise(store.get("startupProfile"))
            );
        }
        catch(error){
            console.warn(error);
        }
        return setting?.value || localStorage.getItem(startupStorageKey) || null;
    }

    async function setStartupProfile(name){
        if(name){
            localStorage.setItem(startupStorageKey,name);
        }
        else{
            localStorage.removeItem(startupStorageKey);
        }
        try{
            await withStore(settingsStore,"readwrite",store=>{
                if(name){
                    store.put({key:"startupProfile",value:name});
                }
                else{
                    store.delete("startupProfile");
                }
            });
        }
        catch(error){
            console.warn(error);
        }
    }

    return {
        createProfile,
        saveProfile,
        saveProfileBackup,
        saveProfileToDatabase,
        openProfile,
        deleteProfile,
        renameProfile,
        getProfiles,
        getMostRecentProfileName,
        getStartupProfile,
        setStartupProfile,
        normalizeProfile
    };
})();
