export interface Item {
    sourceSheet:              ItemSourceSheet;
    name:                     string;
    image?:                   string;
    variation?:               null;
    bodyTitle?:               null | string;
    pattern?:                 null;
    patternTitle?:            null;
    diy?:                     boolean;
    bodyCustomize?:           boolean;
    patternCustomize?:        boolean;
    patternCustomizeOptions?: null;
    stackSize?:               number;
    kitCost?:                 number | null;
    kitType?:                 null;
    cyrusCustomizePrice?:     number | null;
    buy:                      number;
    sell?:                    number | null;
    size?:                    Size;
    surface?:                 boolean;
    exchangePrice?:           number | null;
    exchangeCurrency?:        ExchangeCurrency | null;
    source?:                  string[];
    sourceNotes?:             string[] | null;
    seasonEvent?:             null | string;
    seasonEventExclusive?:    boolean | null;
    hhaBasePoints?:           number;
    hhaCategory?:             HhaCategory | null;
    interact?:                boolean | InteractEnum;
    tag?:                     string;
    outdoor?:                 boolean;
    speakerType?:             null | string;
    lightingType?:            LightingType | null;
    foodPower?:               number | null;
    catalog?:                 Catalog | null;
    versionAdded?:            VersionAdded;
    unlocked?:                boolean;
    filename?:                string;
    variantId?:               VariantID | null;
    internalId?:              number;
    uniqueEntryId?:           string;
    seriesTranslations?:      SeriesTranslations;
    translations:             Translations | null;
    colors?:                  Color[];
    concepts?:                Concept[];
    set?:                     null | string;
    series?:                  null | string;
    recipe:                   Recipe | null;
    themesTranslations?:      ThemesTranslations;
    villagerEquippable?:      boolean;
    seasonalAvailability?:    SeasonalAvailability;
    type?:                    Type;
    variations?:              VariationElement[];
    styles?:                  Style[];
    themes?:                  Theme[];
    closetImage?:             null | string;
    storageImage?:            null | string;
    seasonality?:             SeasonalAvailability;
    mannequinSeason?:         SeasonalAvailability | null;
    gender?:                  Gender;
    villagerGender?:          Gender;
    sortOrder?:               number;
    clothGroupId?:            number;
    customize?:               boolean;
    backColor?:               null | string;
    bodyColor?:               string;
    headColor?:               string;
    footColor?:               string;
    penColor1?:               string;
    penColor2?:               string;
    penColor3?:               string;
    penColor4?:               string;
    startDate?:               null | string;
    endDate?:                 null | string;
    nhStartDate?:             null | string;
    nhEndDate?:               null | string;
    shStartDate?:             null | string;
    shEndDate?:               null | string;
    version?:                 string;
    framedImage?:             null | string;
    albumImage?:              null | string;
    inventoryImage?:          null | string;
    shopImage?:               null | string;
    inventoryFilename?:       string;
    storageFilename?:         string;
    shopFilename?:            null | string;
    sizeCategory?:            SizeCategory;
    primaryShape?:            PrimaryShape;
    secondaryShape?:          SecondaryShape;
    vfx?:                     boolean;
    doorDeco?:                boolean;
    vfxType?:                 VfxType | null;
    windowType?:              WindowType | null;
    windowColor?:             WindowColor | null;
    paneType?:                PaneType | null;
    curtainType?:             CurtainType | null;
    curtainColor?:            null | string;
    ceilingType?:             CeilingType;
    uses?:                    number | string;
    fossilGroup?:             string;
    description?:             string[];
    museum?:                  Museum;
    highResTexture?:          null | string;
    genuine?:                 boolean;
    category?:                Category;
    realArtworkTitle?:        string;
    artist?:                  string;
    soundType?:               SoundType;
}

export enum Catalog {
    ForSale = "For sale",
    NotForSale = "Not for sale",
    Seasonal = "Seasonal",
}

export enum Category {
    CeilingDecor = "Ceiling Decor",
    Equipment = "Equipment",
    Floors = "Floors",
    Housewares = "Housewares",
    Miscellaneous = "Miscellaneous",
    Other = "Other",
    Rugs = "Rugs",
    Savory = "Savory",
    Sweet = "Sweet",
    Tools = "Tools",
    WallMounted = "Wall-mounted",
    Wallpaper = "Wallpaper",
}

export enum CeilingType {
    Cloth = "Cloth",
    Gold = "Gold",
    Plain = "Plain",
    Stone = "Stone",
    Tile = "Tile",
    Wood = "Wood",
}

export enum Color {
    Aqua = "Aqua",
    Beige = "Beige",
    Black = "Black",
    Blue = "Blue",
    Brown = "Brown",
    Colorful = "Colorful",
    Gray = "Gray",
    Green = "Green",
    Orange = "Orange",
    Pink = "Pink",
    Purple = "Purple",
    Red = "Red",
    White = "White",
    Yellow = "Yellow",
}

export enum Concept {
    AmusementPark = "amusement park",
    Ancient = "ancient",
    ApparelShop = "apparel shop",
    Arcade = "arcade",
    Bathroom = "bathroom",
    Café = "café",
    ChildSRoom = "child's room",
    CityLife = "city life",
    Concert = "concert",
    ConstructionSite = "construction site",
    Den = "den",
    European = "European",
    Expensive = "expensive",
    Facility = "facility",
    Fancy = "fancy",
    Fantasy = "fantasy",
    Fitness = "fitness",
    FreezingCold = "freezing cold",
    Garden = "garden",
    Harmonious = "harmonious",
    Heritage = "heritage",
    Horror = "horror",
    Hospital = "hospital",
    Kitchen = "kitchen",
    Lab = "lab",
    LivingRoom = "living room",
    Local = "local",
    Music = "music",
    Nature = "nature",
    Ocean = "ocean",
    Office = "office",
    Outdoors = "outdoors",
    Park = "park",
    Party = "party",
    PublicBath = "public bath",
    Resort = "resort",
    Restaurant = "restaurant",
    Retro = "retro",
    School = "school",
    SciFi = "sci-fi",
    Shop = "shop",
    Space = "space",
    Sports = "sports",
    Stylish = "stylish",
    Supermarket = "supermarket",
    Workshop = "workshop",
}

export enum CurtainType {
    Curtains = "Curtains",
    RollerShades = "Roller Shades",
    SlattedBlinds = "Slatted Blinds",
}

export enum ExchangeCurrency {
    Bells = "Bells",
    HeartCrystals = "Heart Crystals",
    HotelTickets = "Hotel Tickets",
    NookMiles = "Nook Miles",
    NookPoints = "Nook Points",
    Poki = "Poki",
}

export enum Gender {
    Free = "Free",
    Manly = "Manly",
    Womanly = "Womanly",
}

export enum HhaCategory {
    AC = "AC",
    Appliance = "Appliance",
    Audio = "Audio",
    Clock = "Clock",
    Doll = "Doll",
    Dresser = "Dresser",
    Food = "Food",
    Kitchen = "Kitchen",
    Lighting = "Lighting",
    MusicalInstrument = "MusicalInstrument",
    Pet = "Pet",
    Plant = "Plant",
    SmallGoods = "SmallGoods",
    Trash = "Trash",
    Tv = "TV",
}

export enum InteractEnum {
    Bed = "Bed",
    Chair = "Chair",
    Kitchenware = "Kitchenware",
    Mirror = "Mirror",
    MusicPlayer = "Music Player",
    MusicalInstrument = "Musical Instrument",
    Storage = "Storage",
    Toilet = "Toilet",
    Trash = "Trash",
    Tv = "TV",
    Wardrobe = "Wardrobe",
    Workbench = "Workbench",
}

export enum LightingType {
    Candle = "Candle",
    Emission = "Emission",
    Fluorescent = "Fluorescent",
    Monitor = "Monitor",
    Shade = "Shade",
    Spotlight = "Spotlight",
}

export enum SeasonalAvailability {
    AllYear = "All Year",
    Autumn = "Autumn",
    Fall = "Fall",
    Spring = "Spring",
    Summer = "Summer",
    SummerWinter = "Summer; Winter",
    Winter = "Winter",
}

export enum Museum {
    Room1 = "Room 1",
    Room2 = "Room 2",
    Room3 = "Room 3",
}

export enum PaneType {
    Glass = "Glass",
    Screen = "Screen",
}

export enum PrimaryShape {
    ALine = "A-line",
    ALong = "A-long",
    BLong = "B-long",
    Balloon = "Balloon",
    Balloonemm = "Balloonemm",
    Box = "Box",
    Dress = "Dress",
    Kimono = "Kimono",
    Marinesuit = "Marinesuit",
    Overall = "Overall",
    Rib = "Rib",
    Robe = "Robe",
    Salopette = "Salopette",
    Salopetteemm = "Salopetteemm",
}

export interface Recipe {
    sourceSheet:           RecipeSourceSheet;
    name:                  string;
    image:                 string;
    imageSh:               null | string;
    buy:                   number;
    sell:                  number | null;
    exchangePrice:         number | null;
    exchangeCurrency:      ExchangeCurrency | null;
    source:                string[];
    sourceNotes:           string[] | null;
    seasonEvent:           null | string;
    seasonEventExclusive:  boolean | null;
    versionAdded:          VersionAdded;
    unlocked:              boolean;
    recipesToUnlock:       number;
    category:              Category;
    craftedItemInternalId: number;
    cardColor:             null | string;
    diyIconFilename:       string;
    diyIconFilenameSh:     null | string;
    serialId:              number;
    internalId:            number;
    uniqueEntryId:         string;
    materials:             { [key: string]: number };
    materialsTranslations: { [key: string]: PatternTranslations | null };
}

export interface PatternTranslations {
    sourceSheet?: PatternTranslationsSourceSheet;
    id?:          number;
    eUde:         string;
    eUen:         string;
    eUit:         string;
    eUnl:         string;
    eUru:         string;
    eUfr:         string;
    eUes:         string;
    uSen:         string;
    uSfr:         string;
    uSes:         string;
    jPja:         string;
    kRko:         string;
    tWzh:         string;
    cNzh:         string;
    plural?:      boolean;
}

export enum PatternTranslationsSourceSheet {
    AccessoriesVariants = "Accessories Variants",
    BagsVariants = "Bags Variants",
    CapsVariants = "Caps Variants",
    DressUpVariants = "Dress-Up Variants",
    EventItems = "Event Items",
    Floors = "Floors",
    Fossils = "Fossils",
    Furniture = "Furniture",
    HandbagsVariants = "Handbags Variants",
    HelmetsVariants = "Helmets Variants",
    ItemPatternNames = "Item Pattern Names",
    ItemVariantNames = "Item Variant Names",
    Plants = "Plants",
    Shells = "Shells",
    Tools = "Tools",
    TopsVariants = "Tops Variants",
}

export enum RecipeSourceSheet {
    Recipes = "Recipes",
}

export enum VersionAdded {
    The100 = "1.0.0",
    The110 = "1.1.0",
    The1100 = "1.10.0",
    The1110 = "1.11.0",
    The120 = "1.2.0",
    The130 = "1.3.0",
    The140 = "1.4.0",
    The150 = "1.5.0",
    The160 = "1.6.0",
    The170 = "1.7.0",
    The180 = "1.8.0",
    The190 = "1.9.0",
    The200 = "2.0.0",
    The204 = "2.0.4",
    The300 = "3.0.0",
    The302 = "3.0.2",
}

export enum SecondaryShape {
    H = "H",
    L = "L",
    N = "N",
}

export interface SeriesTranslations {
    sourceSheet: SeriesTranslationsSourceSheet;
    id:          string;
    eUde:        string;
    eUen:        string;
    eUit:        string;
    eUnl:        string;
    eUru:        string;
    eUfr:        string;
    eUes:        string;
    uSen:        string;
    uSfr:        string;
    uSes:        string;
    jPja:        string;
    kRko:        string;
    tWzh:        string;
    cNzh:        string;
    plural:      boolean;
}

export enum SeriesTranslationsSourceSheet {
    FashionThemes = "Fashion Themes",
    HHAThemes = "HHA Themes",
}

export enum Size {
    The05X1 = "0.5x1",
    The15X15 = "1.5x1.5",
    The1X05 = "1x0.5",
    The1X1 = "1x1",
    The1X15 = "1x1.5",
    The1X2 = "1x2",
    The2X05 = "2x0.5",
    The2X1 = "2x1",
    The2X15 = "2x1.5",
    The2X2 = "2x2",
    The3X1 = "3x1",
    The3X2 = "3x2",
    The3X3 = "3x3",
    The4X3 = "4x3",
    The4X4 = "4x4",
    The5X5 = "5x5",
}

export enum SizeCategory {
    Large = "Large",
    Medium = "Medium",
    Small = "Small",
}

export enum SoundType {
    Crash = "Crash",
    DrumSet = "Drum set",
    HiHat = "Hi-hat",
    Kick = "Kick",
    Melody = "Melody",
    Snare = "Snare",
}

export enum ItemSourceSheet {
    Accessories = "Accessories",
    Artwork = "Artwork",
    Bags = "Bags",
    Bottoms = "Bottoms",
    CeilingDecor = "Ceiling Decor",
    ClothingOther = "Clothing Other",
    DressUp = "Dress-Up",
    Fencing = "Fencing",
    Floors = "Floors",
    Fossils = "Fossils",
    Gyroids = "Gyroids",
    Headwear = "Headwear",
    Housewares = "Housewares",
    MessageCards = "Message Cards",
    Miscellaneous = "Miscellaneous",
    Music = "Music",
    Other = "Other",
    Photos = "Photos",
    Plants = "Plants",
    Posters = "Posters",
    Rugs = "Rugs",
    Shoes = "Shoes",
    Socks = "Socks",
    ToolsGoods = "Tools/Goods",
    Tops = "Tops",
    Umbrellas = "Umbrellas",
    WallMounted = "Wall-mounted",
    Wallpaper = "Wallpaper",
}

export enum Style {
    Active = "Active",
    Cool = "Cool",
    Cute = "Cute",
    Elegant = "Elegant",
    Gorgeous = "Gorgeous",
    Simple = "Simple",
}

export enum Theme {
    Comfy = "comfy",
    Everyday = "everyday",
    FairyTale = "fairy tale",
    Formal = "formal",
    Goth = "goth",
    Outdoorsy = "outdoorsy",
    Party = "party",
    Sporty = "sporty",
    Theatrical = "theatrical",
    Vacation = "vacation",
    Work = "work",
}

export interface ThemesTranslations {
    party?:        SeriesTranslations;
    everyday?:     SeriesTranslations;
    comfy?:        SeriesTranslations;
    outdoorsy?:    SeriesTranslations;
    vacation?:     SeriesTranslations;
    "fairy tale"?: SeriesTranslations;
    theatrical?:   SeriesTranslations;
    formal?:       SeriesTranslations;
    sporty?:       SeriesTranslations;
    work?:         SeriesTranslations;
    goth?:         SeriesTranslations;
}

export interface Translations {
    sourceSheet: TranslationsSourceSheet;
    id:          number | string;
    eUde:        string;
    eUen:        string;
    eUit:        string;
    eUnl:        string;
    eUru:        string;
    eUfr:        string;
    eUes:        string;
    uSen:        string;
    uSfr:        string;
    uSes:        string;
    jPja:        string;
    kRko:        string;
    tWzh:        string;
    cNzh:        string;
    plural:      boolean;
}

export enum TranslationsSourceSheet {
    Accessories = "Accessories",
    Art = "Art",
    Bags = "Bags",
    Bottoms = "Bottoms",
    BugModels = "Bug Models",
    Caps = "Caps",
    CraftingItems = "Crafting Items",
    Dishes = "Dishes",
    DoorDeco = "Door Deco",
    DressUp = "Dress-Up",
    Etc = "Etc",
    EventItems = "Event Items",
    Fencing = "Fencing",
    FishModels = "Fish Models",
    Floors = "Floors",
    Fossils = "Fossils",
    Furniture = "Furniture",
    Gyroids = "Gyroids",
    Handbags = "Handbags",
    HarvSIslandItems = "Harv's Island Items",
    Helmets = "Helmets",
    ItemPatternTypes = "Item Pattern Types",
    Music = "Music",
    Photos = "Photos",
    Plants = "Plants",
    Posters = "Posters",
    Rugs = "Rugs",
    Shells = "Shells",
    Shoes = "Shoes",
    Socks = "Socks",
    Tools = "Tools",
    Tops = "Tops",
    Turnips = "Turnips",
    Umbrellas = "Umbrellas",
    Wallpaper = "Wallpaper",
    Wetsuits = "Wetsuits",
}

export enum Type {
    AcceEyeMouth = "AcceEyeMouth",
    AccessoryEye = "AccessoryEye",
    AccessoryEyeMouthInvisibleNose = "AccessoryEyeMouthInvisibleNose",
    AccessoryMouth = "AccessoryMouth",
    AccessoryMouthEarJaw = "AccessoryMouthEarJaw",
    AccessoryMouthInvisibleNose = "AccessoryMouthInvisibleNose",
    AccessoryOneEye = "AccessoryOneEye",
    HeadCap = "HeadCap",
    HeadFace = "HeadFace",
    HeadFullFace = "HeadFullFace",
    HeadHairOrnamentBack = "HeadHairOrnament_Back",
    HeadHairOrnamentFront = "HeadHairOrnament_Front",
    HeadHairOrnamentLeft = "HeadHairOrnament_Left",
    HeadHairOrnamentPeak = "HeadHairOrnament_Peak",
    HeadHairOrnamentTop = "HeadHairOrnament_Top",
    HeadgearHasBang = "Headgear_HasBang",
    HeadgearHasEar = "Headgear_HasEar",
    HeadgearNoEar = "Headgear_NoEar",
    HeadgearNoEarNoJaw = "Headgear_NoEarNoJaw",
}

export enum VariantID {
    The0_0 = "0_0",
    The0_1 = "0_1",
    The0_2 = "0_2",
    The0_3 = "0_3",
    The0_4 = "0_4",
    The0_5 = "0_5",
    The0_6 = "0_6",
    The0_7 = "0_7",
    The1_0 = "1_0",
    The1_1 = "1_1",
    The1_2 = "1_2",
    The1_3 = "1_3",
    The1_4 = "1_4",
    The1_5 = "1_5",
    The1_6 = "1_6",
    The1_7 = "1_7",
    The2_0 = "2_0",
    The2_1 = "2_1",
    The2_2 = "2_2",
    The2_3 = "2_3",
    The2_4 = "2_4",
    The2_5 = "2_5",
    The2_6 = "2_6",
    The2_7 = "2_7",
    The3_0 = "3_0",
    The3_1 = "3_1",
    The3_2 = "3_2",
    The3_3 = "3_3",
    The3_4 = "3_4",
    The3_5 = "3_5",
    The3_6 = "3_6",
    The3_7 = "3_7",
    The4_0 = "4_0",
    The4_1 = "4_1",
    The4_2 = "4_2",
    The4_3 = "4_3",
    The4_4 = "4_4",
    The4_5 = "4_5",
    The4_6 = "4_6",
    The4_7 = "4_7",
    The5_0 = "5_0",
    The5_1 = "5_1",
    The5_2 = "5_2",
    The5_3 = "5_3",
    The5_4 = "5_4",
    The5_5 = "5_5",
    The5_6 = "5_6",
    The5_7 = "5_7",
    The6_0 = "6_0",
    The6_1 = "6_1",
    The6_2 = "6_2",
    The6_3 = "6_3",
    The6_4 = "6_4",
    The6_5 = "6_5",
    The6_6 = "6_6",
    The6_7 = "6_7",
    The7_0 = "7_0",
    The7_1 = "7_1",
    The7_2 = "7_2",
    The7_3 = "7_3",
    The7_4 = "7_4",
    The7_5 = "7_5",
    The7_6 = "7_6",
    The7_7 = "7_7",
}

export interface VariationElement {
    closetImage?:             null | string;
    storageImage?:            string;
    variation:                number | null | string;
    exchangePrice?:           number | null;
    exchangeCurrency?:        ExchangeCurrency | null;
    seasonEvent:              null | string;
    seasonEventExclusive:     boolean | null;
    seasonality?:             SeasonalAvailability;
    mannequinSeason?:         SeasonalAvailability | null;
    gender?:                  Gender;
    villagerGender?:          Gender;
    sortOrder?:               number;
    filename:                 string;
    clothGroupId?:            number;
    internalId:               number;
    uniqueEntryId:            string;
    variantTranslations?:     PatternTranslations | null;
    colors?:                  Color[];
    image?:                   string;
    pattern?:                 null | string;
    patternTitle?:            null | string;
    patternCustomizeOptions?: PatternCustomizeOptions | null;
    kitType?:                 KitType | null;
    cyrusCustomizePrice?:     number;
    surface?:                 boolean;
    hhaCategory?:             HhaCategory | null;
    variantId?:               VariantID;
    concepts?:                Concept[];
    stackSize?:               number;
    foodPower?:               number | null;
    patternTranslations?:     PatternTranslations;
    doorDeco?:                boolean;
    soundType?:               SoundType;
    uses?:                    number | string;
}

export enum KitType {
    Normal = "Normal",
    Pumpkin = "Pumpkin",
    RainbowFeather = "Rainbow feather",
}

export enum PatternCustomizeOptions {
    Default = "Default",
    DefaultCustom = "Default; Custom",
    DefaultCustomSable = "Default; Custom; Sable",
}

export enum VfxType {
    LightOff = "LightOff",
    Random = "Random",
    Synchro = "Synchro",
}

export enum WindowColor {
    BlackMetal = "Black Metal",
    DarkWood = "Dark Wood",
    GreyMetal = "Grey Metal",
    GreyWood = "Grey Wood",
    LightWood = "Light Wood",
    NaturalWood = "Natural Wood",
    WhiteMetal = "White Metal",
    WhiteWood = "White Wood",
    Wood = "Wood",
}

export enum WindowType {
    Arch = "Arch",
    Circle = "Circle",
    FourPane = "Four Pane",
    SinglePane = "Single Pane",
    SlidingPane = "Sliding Pane",
}
