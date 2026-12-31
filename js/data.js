const APP_VERSION = "0.1.0-web";

const SPRITE_DROP_TIMER = {
    enabled:true,
    label:"Next Sprite Drop",
    cadence:"announced",
    releaseDate:"2027-01-08",
    note:"Next announced Sprite rotation: January 8; release time not announced."
};

const LOBBY_HACK_GROUPS = [
    {
        name:"Sprites",
        items:[
            { code:"JonesyIsGolden", reward:"Gold Jonesy Sprite" },
            { code:"Born2Play", reward:"Cheat Master Adventure Sprite" },
            { code:"8BitBlast", reward:"Cheat Master 8-Bit Sprite" },
            { code:"GottaGoFast", reward:"Cheat Master Sonic Sprite" },
            { code:"IWannaFlyHigh", reward:"Cheat Master Tails Sprite" },
            { code:"Play4All", reward:"Cheat Master Jonesy Sprite" },
            { code:"GatherAndCraft", reward:"Cheat Master Bush Sprite (Requires Quest In-Game)" }
        ]
    },
    {
        name:"Loading Screens & Locker Items",
        items:[
            { code:"WeAreTheWorldChampionsToday", reward:"FNCS Sentry Back Bling" },
            { code:"9Years", reward:"9th Birthday Sprite Spray" },
            { code:"SAYH12WR1X3L", reward:"Wrixel's Hero Portrait Spray" },
            { code:"YourThoughtsAreMine", reward:"Void Master Geno style + 5,000 Sprite Dust (Requires hidden story quest)" },
            { code:"BeMoreAlien", reward:"Override Ready Loading Screen" },
            { code:"ReachYourImpossible", reward:"Block Party Loading Screen" }
        ]
    },
    {
        name:"Consumable Resources",
        items:[
            { code:"DOOR2DOOR4CANDY", reward:"2 Extraction Accelerators" },
            { code:"runSystemOverride", reward:"5,000 Sprite Dust (Requires story quest completion)" },
            { code:"ImTheRealEdgelord", reward:"5,000 Sprite Dust (Requires story quest completion)" },
            { code:"MagicIsReal", reward:"5,000 Sprite Dust (Requires Bastian story quest completion)" },
            { code:"VeryScaryPumpkin", reward:"3 Snack-O'-Lanterns" },
            { code:"IThinkTheKeyFoundMeChat", reward:"1 Extraction Accelerator" },
            { code:"BoneRattler", reward:"4 Spicy Tacos" },
            { code:"WhoCrackedTheCode", reward:"40,000 XP" },
            { code:"DustySprites", reward:"5,000 Sprite Dust" },
            { code:"AlmostScaringSeason", reward:"2 Cheat Code Locators" },
            { code:"PlayToLevelUp", reward:"2,000 Sprite Dust" },
            { code:"ChatFindMeAnotherCode", reward:"2 Cheat Code Locators" },
            { code:"NOCTURNEOP55N1", reward:"2 Extraction Accelerators" },
            { code:"DestinyAwaits", reward:"2 Llama Supply Drops" },
            { code:"BlinkyInkyPinkyClyde", reward:"5,000 Sprite Dust" },
            { code:"BeamMeUp", reward:"2 Extraction Accelerators" },
            { code:"DustInTheWind", reward:"5,000 Sprite Dust" },
            { code:"NoProLlama", reward:"1 Llama Supply Drop" },
            { code:"WhereIsTheDustyTree", reward:"5,000 Sprite Dust" },
            { code:"ChatWhereDoYouFindTheKey", reward:"2 Extraction Accelerators" },
            { code:"InvalidCheat", reward:"2 Cheat Code Locators" },
            { code:"H0p0nVC", reward:"2,000 Sprite Dust" },
            { code:"OverrideXP", reward:"40,000 XP" },
            { code:"Magilume", reward:"2,000 Sprite Dust" },
            { code:"Chispambo", reward:"2,000 Sprite Dust" },
            { code:"Abgestaubt", reward:"2,000 Sprite Dust" },
            { code:"PerlimPinPin", reward:"2,000 Sprite Dust" },
            { code:"SurviveTheNight", reward:"2 Cheat Code Locators" },
            { code:"FindItChat", reward:"2 Cheat Code Locators" },
            { code:"TakeYourHeart", reward:"2 Extraction Accelerators" },
            { code:"PerfectOrder", reward:"4 Spicy Tacos" },
            { code:"O2Override", reward:"1 Llama Supply Drop & 1 Portable Extractor" }
        ]
    },
    {
        name:"Fun Effects",
        items:[
            { code:"B1gbodysw3rve", reward:"Plays Lil Krazy by Yeat" },
            { code:"Pr1vat3j3t", reward:"Plays Marching by Yeat" },
            { code:"LUHLEAKYZ", reward:"Plays Time Passed by Yeat" },
            { code:"CrowsAreAfraid", reward:"Turns you into a Scarecrow." },
            { code:"S7H-50P-R03", reward:"Plays Geno's story quest (Requires Geno: The Ultimate Reality story quest)" },
            { code:"PumpkinSpiceLife", reward:"Turns you into a Pumpkin." },
            { code:"PowerOut", reward:"FNAF Jumpscare." },
            { code:"BRB", reward:"Turns you into a toilet." },
            { code:"InsertCoinToContinue", reward:"Turns you into an arcade machine." },
            { code:"DontBlockMe", reward:"Turns you into a Tetrimino." },
            { code:"LetsBlockAndRoll", reward:"Turns you into a Tetrimino." }
        ]
    }
];

const VARIANTS = [
    { id:"normal", label:"Base", prefix:"" },
    { id:"gold", label:"Gold", prefix:"gold-" },
    { id:"gummy", label:"Gummy", prefix:"gummy-" },
    { id:"galaxy", label:"Galaxy", prefix:"galaxy-" },
    { id:"holofoil", label:"Holofoil", prefix:"holofoil-" },
    { id:"cube", label:"Cube", prefix:"cube-" },
    { id:"gem", label:"Gem", prefix:"gem-" },
    { id:"quack", label:"Quack", prefix:"quack-" }
];

const LEGACY_FAMILIES = [
    { name:"John Wick", rarity:"Mythic", ability:"Knocking players reveals others nearby. Mark duration increases with each Level Up.", variants:["normal"] },
    { name:"Batman", rarity:"Mythic", ability:"Grants the ability to launch in the air and deploy the Bat Cape.", variants:["normal","gold","gummy","galaxy","holofoil","cube"] },
    { name:"Water", rarity:"Rare", ability:"Replenish shields while standing in water. Shield restored per tick increases with each Level Up.", variants:["normal","gold","gummy","galaxy","holofoil","gem","quack"] },
    { name:"Earth", rarity:"Rare", ability:"Chance to find additional rare items when opening chests. Chance increases with each Level Up.", variants:["normal","gold","gummy","galaxy","gem","cube","quack"] },
    { name:"Fire", rarity:"Rare", ability:"Creates a fiery burst after dealing enough damage to an enemy. Required damage decreases with each Level Up.", variants:["normal","gold","gummy","galaxy","holofoil","cube","quack"] },
    { name:"Duck", rarity:"Epic", ability:"Emoting or Jamming replenishes shields. Shield restored per tick increases with each Level Up.", variants:["normal","gold","gummy","galaxy","holofoil","gem"] },
    { name:"Ghost", rarity:"Epic", ability:"Grants cloak for a duration upon reloading. Cloak duration increases with each Level Up.", variants:["normal","gold","gummy","galaxy","holofoil"] },
    { name:"Dream", rarity:"Legendary", ability:"Grants a random item at each level, exploding with legendary loot at Max Level. Loot value increases with each Level Up.", variants:["normal","gold","gummy","galaxy","cube"] },
    { name:"Demon", rarity:"Epic", ability:"Siphon health and shields when you eliminate an opponent. Healing increases with each Level Up.", variants:["normal","gold","gummy","galaxy","gem"] },
    { name:"Punk", rarity:"Legendary", ability:"Possibly nothing... or infinitely something.", variants:["normal","gold","gummy","galaxy","gem","cube"] },
    { name:"King", rarity:"Epic", ability:"Your Pickaxe deals more damage. Bonus damage increases with each Level Up.", variants:["normal","gold","gummy","galaxy","holofoil"] },
    { name:"Burnt Peanut", rarity:"Mythic", ability:"Eliminating players may drop more loot, sometimes mythic. Drop chance increases with each Level Up.", variants:["normal"] },
    { name:"Vini Jr", rarity:"Mythic", ability:"Sprinting makes your slide destructive. Slidekicking enemies increases rate of fire and reload speed.", variants:["normal"] },
    { name:"Zero Point", rarity:"Mythic", ability:"Spawn a Shield Bubble Jr. when using a healing item on yourself. Bubble duration increases with each Level Up.", variants:["normal","gold","gummy","galaxy","holofoil","cube","gem","quack"] },
    { name:"Fishy", rarity:"Rare", ability:"Swim speed is greatly increased. Taking damage briefly increases movement speed. Bonuses increase with each Level Up.", variants:["normal","gold","gummy","galaxy","cube"] },
    { name:"Striker", rarity:"Epic", ability:"Gain Overdrive when you Mantle, Hurdle, or Wall Scramble. Duration increases with each Level Up.", variants:["normal","gold","gummy","galaxy","holofoil"] },
    { name:"Aura", rarity:"Epic", ability:"Gain a Shock Rock charge after dealing enough damage to enemies. Required damage decreases with each Level Up.", variants:["normal","gold","gummy","galaxy","gem"] },
    { name:"Boss", rarity:"Legendary", ability:"Grants an increase to your max HP and Shield. Bonus increases with each Level Up.", variants:["normal","gold","gummy","galaxy","cube"] },
    { name:"Grim", rarity:"Mythic", ability:"Players who attack you are marked for a duration. Mark duration increases with each Level Up.", variants:["normal","gold","gummy","galaxy","holofoil","gem","cube"] },
    { name:"Air", rarity:"Rare", ability:"Increases sprinting speed and jump height, and nullifies fall damage. Jump height increases with each Level Up.", variants:["normal","gold","gummy","galaxy","holofoil"] },
    { name:"Seven", rarity:"Legendary", ability:"Enemy player foot trails are visible to your Squad. Trail duration increases with each Level Up.", variants:["normal","gold","gummy","galaxy","holofoil"] },
    { name:"Pollo", rarity:"Mythic", ability:"Eliminations slowly replenish shield for you and nearby squad members. Duration increases with each Level Up.", variants:["normal"] },
    { name:"Llama", rarity:"Mythic", ability:"Opening ammo boxes has a chance to grant a weapon upgrade. Chance increases with each Level Up.", variants:["normal","gold","gummy","galaxy","gem"] },
    { name:"Peely", rarity:"Mythic", ability:"Pings players with rare sprites nearby, but marks you on the map. Detection radius increases with each Level Up.", variants:["normal","gold","gummy","galaxy","holofoil"] },
    { name:"Ironmouse", rarity:"Mythic", ability:"Regenerate health over time when low. While regenerating, gain Cloak and low gravity.", variants:["normal"] }
];

const OVERRIDE_VARIANTS = [
    { id:"base", label:"Base" },
    { id:"gold", label:"Gold", prefix:"gold-" },
    { id:"cheatmaster", label:"Cheat Master", prefix:"cheatmaster-" },
    { id:"loothacker", label:"Loot Hacker", prefix:"loot-hacker-" },
    { id:"bountyhunter", label:"Bounty Hunter", prefix:"bounty-hunter-" },
    { id:"tricktreat", label:"Trick or Treat", prefix:"trick-or-treat-" },
    { id:"quack", label:"Quack", prefix:"quack-" }
];

const OVERRIDE_FAMILIES = [
    { name:"Jonesy", rarity:"Rare", ability:"Recover health or shields after being damaged, after a short duration. Amount healed increases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat","quack"] },
    { name:"Adventure", rarity:"Rare", ability:"Upgrades a random item in the player's inventory with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat","quack"] },
    { name:"Bush", rarity:"Rare", ability:"Grants a bush after a duration, and grants a bush on elimination at max level. Activation time decreases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat","quack"] },
    { name:"Sonic", rarity:"Epic", ability:"Gotta Go Fast! Sprint faster with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Tails", rarity:"Epic", ability:"Grants the ability to hover with the help of Tails. Hover speed increases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Shadow", rarity:"Epic", ability:"Automatically reloads unequipped weapons over time, and reloads the equipped weapon at max level.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"8-Bit", rarity:"Rare", ability:"Find an 8-Bit Shotgun in your first chest and gain a score multiplier for it.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Jackrabbit", rarity:"Legendary", ability:"Grants the ability to perform another jump while mid-air. Cooldown between jumps decreases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Crown", rarity:"Mythic", ability:"Only levels up by winning matches. Levels up faster with Crown Wins. New variants unlock after mastering.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Killswitch", rarity:"Epic", ability:"Enter Hangtime with improved accuracy when aiming while jumping and falling. Accuracy increases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Klombo", rarity:"Mythic", ability:"Grants random items at each level, only levels up by consuming items. Item quality increases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat","quack"] },
    { name:"Mega Man", rarity:"Rare", ability:"Slip and slide around with reduced friction while sliding. Slide farther with each Level Up.", variants:["base"] },
    { name:"Overshield", rarity:"Rare", ability:"Grants Overshield over time. Overshield amount increases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Pond", rarity:"Epic", ability:"Jump shortly after landing to trigger a Super Jump when charges are present. Gain charges over time. Super Jump strength increases and cooldown decreases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"X-Ray", rarity:"Legendary", ability:"Periodically marks nearby enemies. Detection radius increases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Onigiri", rarity:"Rare", ability:"Activates Overdrive after you eat or drink a consumable. Overdrive lasts longer with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Storm Scout", rarity:"Rare", ability:"Applies Overdrive after taking storm damage and reveals future Storm Circles at max level.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Blinky", rarity:"Legendary", ability:"Grants cloak for a duration when you take damage. Cloak duration increases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Dumpster Dive", rarity:"Epic", ability:"Food provides bonus healing. Find food when jumping out of hiding props and sometimes when opening containers. Find better food with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Birthday", rarity:"Rare", ability:"Opening chests has a chance to spawn a piece of cake. Eliminations can spawn cake at max level. Chance to spawn cake increases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Crash Bandicoot", rarity:"Legendary", ability:"Jump in the air to trigger a whirlwind attack, damaging and knocking back nearby enemies. Damage increases and cooldown decreases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Morgana", rarity:"Epic", ability:"Increases the effectiveness of healing items. Healing effectiveness increases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Spooky Dash", rarity:"Mythic", ability:"Jump in the air to phase through some objects. Gain charges over time. Charge cooldown decreases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat","quack"] },
    { name:"The Deer", rarity:"Legendary", ability:"Melee attacks deal more damage. Melee attack damage increases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Vampire", rarity:"Legendary", ability:"Recover health when damaging an enemy. Health recovered increases with each Level Up.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"Honey", rarity:"Epic", ability:"Ranged weapon hits have a chance to spawn bees at the hit location.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] },
    { name:"One Wish Willow", rarity:"Mythic", ability:"Extracts enemies' equipped Sprites upon elimination and pushes nearby enemies away when damaged. Removing it marks you on the map.", variants:["base","gold","cheatmaster","loothacker","bountyhunter","tricktreat"] }
];

const TREASURE_HUNTERS_VARIANTS = [
    { id:"base", label:"Base" },
    { id:"fortune", label:"Fortune", prefix:"fortune-" },
    { id:"cursed", label:"Cursed", prefix:"cursed-" },
    { id:"gold", label:"Gold", prefix:"gold-" }
];

const TREASURE_HUNTERS_FAMILIES = [
    { name:"Halfpeel'd", rarity:"Rare", ability:"Marks eliminations on the map.", variants:["base","fortune","cursed","gold"] },
    { name:"Re-Pete", rarity:"Rare", ability:"Increases reload speed, with a chance that reloading refunds ammo.", variants:["base","fortune","cursed","gold"] },
    { name:"Barry O'Fish", rarity:"Rare", ability:"Reduces tactical sprint stamina drain when in water.", variants:["base","fortune","cursed","gold"] },
    { name:"Wayfinder", rarity:"Rare", ability:"Reveals Sprites nearby and grants more items when opening Buried Chests.", variants:["base","fortune","cursed","gold"] },
    { name:"Chester", rarity:"Epic", ability:"Grants a chance to spawn extra loot from Treasure Chests and nullifies fall damage.", variants:["base","fortune","cursed","gold"] },
    { name:"Kelper", rarity:"Epic", ability:"Restores health over time when in water.", variants:["base","fortune","cursed","gold"] },
    { name:"Exmarks", rarity:"Epic", ability:"Reveals Treasure Maps and Wanted Posters.", variants:["base","fortune","cursed","gold"] },
    { name:"Lil' Squibbly", rarity:"Epic", ability:"Jumping into a fishing hole fishes it and gives some bonus loot.", variants:["base","fortune","cursed","gold"] },
    { name:"Squiplash", rarity:"Epic", ability:"Deploys a Healing Smoke Bomb at low health. Cooldown decreases and duration and healing increase with each Level Up.", variants:["base","fortune","cursed","gold"] },
    { name:"Lil' Flacko", rarity:"Legendary", ability:"Creates a small shockwave on landing, knocking back enemies.", variants:["base","fortune","cursed","gold"] },
    { name:"Lil' Uzi Vert Jr.", rarity:"Legendary", ability:"Generates a Chug Splash effect when restoring shields.", variants:["base","fortune","cursed","gold"] },
    { name:"Plundarrgh", rarity:"Mythic", ability:"Opening a Chest grants increased pickaxe speed and movement speed.", variants:["base","fortune","cursed","gold"] },
    { name:"Transponder Snail", rarity:"Legendary", ability:"Grants extra resources on pickup. Teammates with this Sprite equipped also receive extra resources.", variants:["base"] },
    { name:"Sweet Dreams", rarity:"Mythic", ability:"Grants a random item at each level, exploding with Mythic loot at Max Level.", variants:["base"] },
    { name:"Mini Miku", rarity:"Mythic", ability:"Grants a Friendship Bubble when emoting with other players. Cooldown decreases with each Level Up.", variants:["base","fortune","cursed","gold"] },
    { name:"Sir Oscar the Second", rarity:"Legendary", ability:"Increases pickaxe damage and grants a temporary speed boost when your Shield breaks. Pickaxe damage and the speed boost increase with each Level Up.", variants:["base","fortune","cursed","gold"] },
    { name:"Zee", rarity:"Mythic", ability:"Grants regenerating Zero Point dash charges. Maximum charges increase and recharge time decreases with each Level Up.", variants:["base"] }
];

const INFINITE_VARIANTS = [
    { id:"base", label:"Base" },
    { id:"infinite", label:"Infinite", prefix:"infinite-", bonus:"Passively gains Sprite Dust every few seconds while in Infinite POIs." },
    { id:"out-of-time", label:"Out of Time", prefix:"out-of-time-", bonus:"Passively gains Sprite Dust every few seconds while in Infinite POIs." },
    { id:"frozen", label:"Frozen", prefix:"frozen-", bonus:"Increases the chance of finding Legendary loot when opening Chests." },
    ...VARIANTS.filter(variant=>variant.id !== "normal")
];

const INFINITE_FAMILIES = [
    { name:"Nox", rarity:"Legendary", ability:"Reduces cooldown and recharge times. The reduction increases with each Level Up.", variants:["base","infinite","out-of-time","frozen"] },
    { name:"Specks", rarity:"Rare", ability:"Other Sprites in your inventory receive a share of the Sprite XP you earn. The share increases with each Level Up.", variants:["base","infinite","frozen"] },
    { name:"Stitchup", rarity:"Rare", ability:"Increases healing from healing effects. The bonus increases with each Level Up.", variants:["base","infinite","frozen"] },
    { name:"Fixem", rarity:"Rare", ability:"Vehicles you ride have more health and use fuel more slowly. Extra vehicle health increases with each Level Up.", variants:["base","infinite","frozen"] },
    { name:"Burdie", rarity:"Epic", ability:"Nearby allies receive a share of healing consumables you use. The shared amount increases with each Level Up.", variants:["base","infinite","frozen"] },
    { name:"Durrry", rarity:"Epic", ability:"Can find food when looting containers, and food provides extra healing. The chance increases with each Level Up.", variants:["base","infinite","frozen"] },
    { name:"Maddival", rarity:"Epic", ability:"Spawns a Shield Bubble Jr. when your shield breaks. Bubble duration increases with each Level Up.", variants:["base","infinite","frozen"] },
    { name:"Cammo", rarity:"Legendary", ability:"Grants ammo on each Level Up. At max level, eliminations also grant ammo.", variants:["base","infinite","frozen"] },
    { name:"Dirk", rarity:"Legendary", ability:"Crouching for a few seconds grants temporary cloak. Cloak duration increases with each Level Up.", variants:["base","infinite","frozen"] },
    { name:"Fin", rarity:"Mythic", ability:"At max level while you are an Infinite, allows two Infinite-rarity items. Eliminating another Infinite raises this Sprite to max level.", variants:["base","infinite","frozen"] },
    { name:"Pepp", rarity:"Rare", ability:"Sprinting grants the Spicy effect for a few seconds. Cooldown decreases with each Level Up.", variants:["base","infinite","frozen"] },
    { name:"Chiri", rarity:"Epic", ability:"You get revived and revive allies faster. Revive speed increases with each Level Up.", variants:["base","infinite","frozen"] },
    { name:"Snowbud", rarity:"Legendary", ability:"Adds ice to your slide so you slide faster. Speed increases with each Level Up.", variants:["base","infinite","frozen"] },
    { name:"Glitch", rarity:"Mythic", ability:"Upgrades a random item in your inventory with each Level Up.", variants:["base","infinite","frozen"] },
    { name:"Water", rarity:"Rare", ability:"Restores shields while in water for you and nearby squadmates.", variants:["base","gold","gummy","galaxy","holofoil","gem","quack"], legacyFamily:"Water" },
    { name:"Ghost", rarity:"Epic", ability:"Reloading grants temporary cloak. Cloak duration increases with each Level Up.", variants:["base","gold","gummy","galaxy","holofoil"], legacyFamily:"Ghost" },
    { name:"Peeky Peely", rarity:"Legendary", ability:"Marks nearby rare Sprite variants and enemies carrying them, while also revealing your location.", variants:["base","gold","gummy","galaxy","holofoil"], legacyFamily:"Peely" },
    { name:"Air", rarity:"Rare", ability:"Increases sprint speed and jump height and prevents fall damage. Jump height increases with each Level Up.", variants:["base","gold","gummy","galaxy","holofoil"], legacyFamily:"Air" },
    { name:"Seven", rarity:"Legendary", ability:"Shows enemy foot trails to your squad. Trail duration increases with each Level Up.", variants:["base","gold","gummy","galaxy","holofoil"], legacyFamily:"Seven" },
    { name:"Aura", rarity:"Epic", ability:"Grants a Shock Rock charge after dealing enough damage to enemies. Required damage decreases with each Level Up.", variants:["base","gold","gummy","galaxy","gem"], legacyFamily:"Aura" },
    { name:"Zero Point", rarity:"Mythic", ability:"Spawns a Shield Bubble Jr. when you use a healing item on yourself. Bubble duration increases with each Level Up.", variants:["base","gold","gummy","galaxy","holofoil","cube","gem","quack"], legacyFamily:"Zero Point" }
];

function slug(text){
    return text.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}

function buildLegacySprites(){
    return LEGACY_FAMILIES.flatMap(family=>
        VARIANTS.map(variant=>{
            const available = family.variants.includes(variant.id);
            return {
                id:`legacy-${slug(family.name)}-${variant.id}`,
                family:family.name,
                variantId:variant.id,
                variant:variant.label,
                ability:family.ability,
                rarity:available && variant.id === "normal" ? family.rarity : available ? "Special" : "N/A",
                available,
                image:available
                    ? `sprites/S3/${variant.prefix}${slug(family.name)}-sprite.webp`
                    : `sprites/S3/blank-${slug(family.name)}-sprite.webp`
            };
        })
    );
}

function buildOverrideSprites(){
    return OVERRIDE_FAMILIES.flatMap(family=>
        OVERRIDE_VARIANTS.map(variant=>{
            const available = family.variants.includes(variant.id);
            return {
                id:`override-${slug(family.name)}-${variant.id}`,
                family:family.name,
                variantId:variant.id,
                variant:variant.label,
                ability:family.ability,
                rarity:available && variant.id === "base" ? family.rarity : available ? "Special" : "N/A",
                available,
                image:available
                    ? `sprites/S4/${variant.prefix ?? ""}${slug(family.name)}-sprite.webp`
                    : `sprites/S4/${slug(family.name)}-sprite.webp`
            };
        })
    );
}

function buildTreasureHuntersSprites(){
    return TREASURE_HUNTERS_FAMILIES.flatMap(family=>
        TREASURE_HUNTERS_VARIANTS.map(variant=>{
            const available = family.variants.includes(variant.id);
            return {
                id:`treasure-hunters-${slug(family.name)}-${variant.id}`,
                family:family.name,
                variantId:variant.id,
                variant:variant.label,
                ability:family.ability,
                rarity:available && variant.id === "base" ? family.rarity : available ? "Special" : "N/A",
                available,
                image:available
                    ? `sprites/S5/${variant.prefix ?? ""}${slug(family.name)}-sprite.webp`
                    : `sprites/S5/${slug(family.name)}-sprite.webp`
            };
        })
    );
}

function buildInfiniteSprites(){
    return INFINITE_FAMILIES.flatMap(family=>
        INFINITE_VARIANTS.map(variant=>{
            const available = family.variants.includes(variant.id);
            return {
                id:`infinite-${slug(family.name)}-${variant.id}`,
                family:family.name,
                variantId:variant.id,
                variant:variant.label,
                ability:family.ability + (available && variant.bonus ? ` ${variant.bonus}` : ""),
                rarity:available ? (variant.id === "base" ? family.rarity : "Special") : "N/A",
                available,
                image:family.legacyFamily
                    ? `sprites/S3/${available ? variant.prefix || "" : ""}${slug(family.legacyFamily)}-sprite.webp`
                    : `sprites/Infinite/${available ? variant.prefix || "" : ""}${slug(family.name)}-sprite.webp`
            };
        })
    );
}

const SEASONS = [
    {
        id:"infinite",
        label:"Infinite",
        chapter:"Chapter 8",
        season:"Season 1",
        title:"Infinite",
        kind:"current",
        summary:"Chapter 8 Season 1: Infinite, including Winterfest Sprites, Frozen variants, Out of Time Nox, and seven returning Sprite families.",
        variants:INFINITE_VARIANTS,
        families:INFINITE_FAMILIES,
        sprites:buildInfiniteSprites()
    },
    {
        id:"treasure-hunters",
        label:"Treasure Hunters",
        chapter:"Chapter 7",
        season:"Season 5",
        title:"Treasure Hunters",
        kind:"archive",
        summary:"Chapter 7 Season 5: Treasure Hunters, with Fortune and Cursed variants preserved separately from prior collections.",
        variants:TREASURE_HUNTERS_VARIANTS,
        families:TREASURE_HUNTERS_FAMILIES,
        sprites:buildTreasureHuntersSprites()
    },
    {
        id:"override",
        label:"Override",
        chapter:"Chapter 7",
        season:"Season 4",
        title:"Override",
        kind:"archive",
        summary:"Chapter 7 Season 4: Override's new generation of retro gaming-inspired Sprites, separated from the archived Runners collection.",
        variants:OVERRIDE_VARIANTS,
        families:OVERRIDE_FAMILIES,
        sprites:buildOverrideSprites()
    },
    {
        id:"runners-archive",
        label:"Runners Archive",
        chapter:"Chapter 7",
        season:"Season 3",
        title:"Runners Archive",
        kind:"archive",
        summary:"Archived previous-generation Sprite collection, preserved separately so older progress can survive the new season.",
        variants:VARIANTS,
        families:LEGACY_FAMILIES,
        sprites:buildLegacySprites()
    }
];
