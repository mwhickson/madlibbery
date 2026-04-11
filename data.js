const actions = [
    "defeat",
    "defend",
    "escort",
    "find",
    "guard",
    "hunt",
    "investigate",
    "kill",
    "map",
    "negotiate",
    "prevent",
    "rescue",
    "retrieve",
    "trade",
    "travel",
];

const adjectives = [
    "amber",
    "ancient",
    "bejeweled",
    "black",
    "blackened",
    "bloody",
    "blue",
    "bony",
    "bottomless",
    "bright",
    "burning",
    "chaotic",
    "clockwork",
    "crystal",
    "dark",
    "deadly",
    "deep",
    "demonic",
    "diamond",
    "ebony",
    "eerie",
    "emerald",
    "evil",
    "fiery",
    "forbidden",
    "forgotten",
    "foul",
    "golden",
    "green",
    "hidden",
    "invisible",
    "iron",
    "ivory",
    "lawful",
    "leathery",
    "legendary",
    "lost",
    "luminous",
    "marble",
    "mysterious",
    "noble",
    "omninous",
    "otherworldly",
    "opalescent",
    "poison",
    "red",
    "rotted",
    "ruby",
    "sacred",
    "shadowed",
    "silent",
    "silver",
    "sinister",
    "spiked",
    "stone",
    "undead",
    "venomous",
    "verdigris",
    "verdant",
    "white",
];

const adversaries = [
    "army",
    "chorus",
    "clan",
    "council",
    "cult",
    "deity",
    "demon",
    "devil",
    "dragon",
    "empire",
    "giant",
    "god",
    "goddess",
    "guild",
    "king",
    "league",
    "nation",
    "prince",
    "queen",
    "sorcerer",
    "tribe",
    "titan",
    "worm",
    "wyrm",
];

const items = [
    "adornment",
    "amulet",
    "bell",
    "belt",
    "blade",
    "blood",
    "book",
    "boots",
    "bowl",
    "brazier",
    "breath",
    "chalice",
    "circlet",
    "cloak",
    "comb",
    "crown",
    "crucible",
    "drum",
    "egg",
    "elixir",
    "essence",
    "eye",
    "fist",
    "fruit",
    "gem",
    "hammer",
    "harp",
    "head",
    "helm",
    "hide",
    "horn",
    "idol",
    "ink",
    "instrument",
    "jewel",
    "key",
    "knowledge",
    "lantern",
    "mantle",
    "map",
    "necklace",
    "oil",
    "orb",
    "pearl",
    "pipes",
    "relic",
    "ring",
    "ritual",
    "robe",
    "rod",
    "rune",
    "sandals",
    "scale",
    "scales",
    "scepter",
    "scroll",
    "secret",
    "seed",
    "shield",
    "skull",
    "song",
    "soul",
    "spear",
    "spirit",
    "staff",
    "statue",
    "stone",
    "sword",
    "symbol",
    "tablet",
    "tome",
    "tooth",
    "torc",
    "treasure",
    "trident",
    "urn",
    "word",
    "vessel",
];

const locations = [
    "archives",
    "beach",
    "bog",
    "boneyard",
    "camp",
    "cave",
    "cavern",
    "cemetary",
    "chasm",
    "church",
    "city",
    "crypt",
    "desert",
    "dimension",
    "dungeon",
    "fields",
    "forest",
    "fortress",
    "garden",
    "grasslands",
    "grave",
    "grove",
    "hills",
    "isle",
    "island",
    "keep",
    "lake",
    "library",
    "mausoleum",
    "monastery",
    "monolith",
    "monument",
    "mountain",
    "obelisk",
    "ocean",
    "pit",
    "plains",
    "plane",
    "plateau",
    "portal",
    "prison",
    "river",
    "ruins",
    "sanctuary",
    "shrine",
    "stronghold",
    "steppes",
    "swamp",
    "temple",
    "tomb",
    "tower",
    "tree",
    "valley",
    "wastes",
    "wilds",
];

const quest_givers = [
    "apothecary",
    "child",
    "church",
    "city",
    "deity",
    "demon",
    "devil",
    "elemental",
    "emporer",
    "ghost",
    "god",
    "goddess",
    "guild",
    "herbalist",
    "king",
    "library",
    "merchant",
    "monarch",
    "monastery",
    "mysterious stranger",
    "parent",
    "queen",
    "sage",
    "sorcerer",
    "spirit",
    "temple",
    "town",
    "university",
    "village",
    "wizard",
];

// REF: https://rpgalchemy.com/dungeon-world-adventure-builder/
// REF: https://a-dungeon-world.fandom.com/wiki/Dungeon_Starters
const templates = [
    "We are exploring _____ that lies _____ seeking the _____.",

    // >>> exploring...
    // a remote ruin
    // an overgrown necropolis
    // the ruins of an ancient city
    // a flooded settlement
    // an abandoned village
    // a twisting canyon
    // a lost valley
    // a long-forgotten road
    // a legendary battle site
    // a mysterious cavern

    // >>> that lies...
    // on an uncharted island
    // along the edge of a great swamp
    // high in the mountains
    // in a desolate wasteland
    // in the freezing tundra
    // deep in an ancient forest
    // in the windswept badlands
    // among the rolling dunes
    // in a tropical jungle
    // in the middle of hostile territory

    // >>> seeking the...
    // temple of a dead deity.
    // crypt of a forgotten hero.
    // vault of the last dwarven king.
    // prison of a bound demon.
    // lair of a legendary beast.
    // hideout of a notorious thief.
    // cathedral of a fallen god.
    // monastery of a mystic order.
    // fortress of a tyrannical warlord.
    // tower of a mad wizard.

    "We are here to _____ guarded by _____ and _____.",

    // >>> here to...
    // find an ancient artifact
    // search for a cure
    // rescue someone in distress
    // use a sacred site
    // bring a villain to justice
    // find the chosen one
    // recover our souls
    // stop the release of an ancient evil
    // seek forbidden knowledge
    // close an unholy portal

    // >>> guarded by...
    // undead horrors
    // crazed cultists
    // twisted abominations
    // ruthless assassins
    // monstrous hordes
    // foul demons
    // deadly traps
    // powerful constructs
    // wild beasts
    // skilled warriors

    // >>> and...
    // an un-living lord.
    // an alien horror.
    // a fallen angel.
    // an ancient dragon.
    // a powerful sorcerer.
    // a despotic warrior.
    // a zealous priest.
    // an infernal fiend.
    // a criminal mastermind.
    // the one that betrayed us.

    // ---

    /*
    You are at the entrance to NAMED DUNGEON LOCATION, which is located in/on NAMED FANTASTIC / UNNATURAL SURROUNDINGS.
    You have journeyed here to QUEST on behalf of MORALLY AMBIGUOUS CHARACTER.
    Your luck has turned sour though, because IMMEDIATE IMPEDIMENT.
    And that’s a real problem because GRUELING CONSEQUENCES.
    To make matters worse, you have just seen signs of APPROACHING THREAT.
    You can’t turn back since YET ANOTHER ANNOYING REASON.
    */
];

const data = {
    Actions: actions,
    Adjectives: adjectives,
    Adversaries: adversaries,
    Items: items,
    Locations: locations,
    QuestGivers: quest_givers,
    Templates: templates,
};

export { data };
