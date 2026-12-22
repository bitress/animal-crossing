export interface SeasonsAndEvents {
    sourceSheet:        SeasonsAndEventSourceSheet;
    name:               string;
    type:               Type;
    displayName:        string;
    "2022Nh":           null | string;
    "2022Sh":           null | string;
    "2023Nh":           null | string;
    "2023Sh":           null | string;
    "2024Nh":           null | string;
    "2024Sh":           null | string;
    sortDate:           string;
    dateVariesByYear:   boolean;
    startTime:          StartTime;
    endTime:            EndTime;
    nextDayOverlap:     boolean;
    versionAdded:       string;
    versionLastUpdated: VersionLastUpdated;
    internalLabel:      string[] | null;
    uniqueEntryId:      string;
    "2000Nh":           null | string;
    "2000Sh":           null | string;
    "2001Nh":           null | string;
    "2001Sh":           null | string;
    "2002Nh":           null | string;
    "2002Sh":           null | string;
    "2003Nh":           null | string;
    "2003Sh":           null | string;
    "2004Nh":           null | string;
    "2004Sh":           null | string;
    "2005Nh":           null | string;
    "2005Sh":           null | string;
    "2006Nh":           null | string;
    "2006Sh":           null | string;
    "2007Nh":           null | string;
    "2007Sh":           null | string;
    "2008Nh":           null | string;
    "2008Sh":           null | string;
    "2009Nh":           null | string;
    "2009Sh":           null | string;
    "2010Nh":           null | string;
    "2010Sh":           null | string;
    "2011Nh":           null | string;
    "2011Sh":           null | string;
    "2012Nh":           null | string;
    "2012Sh":           null | string;
    "2013Nh":           null | string;
    "2013Sh":           null | string;
    "2014Nh":           null | string;
    "2014Sh":           null | string;
    "2015Nh":           null | string;
    "2015Sh":           null | string;
    "2016Nh":           null | string;
    "2016Sh":           null | string;
    "2017Nh":           null | string;
    "2017Sh":           null | string;
    "2018Nh":           null | string;
    "2018Sh":           null | string;
    "2019Nh":           null | string;
    "2019Sh":           null | string;
    "2020Nh":           null | string;
    "2020Sh":           null | string;
    "2021Nh":           null | string;
    "2021Sh":           null | string;
    "2025Nh":           null | string;
    "2025Sh":           null | string;
    "2026Nh":           null | string;
    "2026Sh":           null | string;
    "2027Nh":           null | string;
    "2027Sh":           null | string;
    "2028Nh":           null | string;
    "2028Sh":           null | string;
    "2029Nh":           null | string;
    "2029Sh":           null | string;
    "2030Nh":           null | string;
    "2030Sh":           null | string;
    "2031Nh":           null | string;
    "2031Sh":           null | string;
    "2032Nh":           null | string;
    "2032Sh":           null | string;
    "2033Nh":           null | string;
    "2033Sh":           null | string;
    "2034Nh":           null | string;
    "2034Sh":           null | string;
    "2035Nh":           null | string;
    "2035Sh":           null | string;
    "2036Nh":           null | string;
    "2036Sh":           null | string;
    "2037Nh":           null | string;
    "2037Sh":           null | string;
    "2038Nh":           null | string;
    "2038Sh":           null | string;
    "2039Nh":           null | string;
    "2039Sh":           null | string;
    "2040Nh":           null | string;
    "2040Sh":           null | string;
    "2041Nh":           null | string;
    "2041Sh":           null | string;
    "2042Nh":           null | string;
    "2042Sh":           null | string;
    "2043Nh":           null | string;
    "2043Sh":           null | string;
    "2044Nh":           null | string;
    "2044Sh":           null | string;
    "2045Nh":           null | string;
    "2045Sh":           null | string;
    "2046Nh":           null | string;
    "2046Sh":           null | string;
    "2047Nh":           null | string;
    "2047Sh":           null | string;
    "2048Nh":           null | string;
    "2048Sh":           null | string;
    "2049Nh":           null | string;
    "2049Sh":           null | string;
    "2050Nh":           null | string;
    "2050Sh":           null | string;
    "2051Nh":           null | string;
    "2051Sh":           null | string;
    "2052Nh":           null | string;
    "2052Sh":           null | string;
    "2053Nh":           null | string;
    "2053Sh":           null | string;
    "2054Nh":           null | string;
    "2054Sh":           null | string;
    "2055Nh":           null | string;
    "2055Sh":           null | string;
    "2056Nh":           null | string;
    "2056Sh":           null | string;
    "2057Nh":           null | string;
    "2057Sh":           null | string;
    "2058Nh":           null | string;
    "2058Sh":           null | string;
    "2059Nh":           null | string;
    "2059Sh":           null | string;
    "2060Nh":           null | string;
    "2060Sh":           null | string;
    translations:       Translations | null;
}

export enum EndTime {
    The1200Am = "12:00 AM",
    The200Am = "2:00 AM",
    The500Am = "5:00 AM",
    The500Pm = "5:00 PM",
    The600Pm = "6:00 PM",
}

export enum SeasonsAndEventSourceSheet {
    SeasonsAndEvents = "Seasons and Events",
}

export enum StartTime {
    The1100Pm = "11:00 PM",
    The1200Am = "12:00 AM",
    The500Am = "5:00 AM",
    The500Pm = "5:00 PM",
    The700Pm = "7:00 PM",
    The900Am = "9:00 AM",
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
    CraftingItems = "Crafting Items",
    EventNames = "Event Names",
    HHAThemes = "HHA Themes",
    ItemVariantNames = "Item Variant Names",
    Shells = "Shells",
}

export enum Type {
    BasegameEvent = "Basegame event",
    BloomingSeason = "Blooming season",
    CalendarSeason = "Calendar season",
    CraftingSeason = "Crafting season",
    NookShoppingEvent = "Nook Shopping event",
    SpecialEvent = "Special event",
    ZodiacSeason = "Zodiac season",
}

export enum VersionLastUpdated {
    The100 = "1.0.0",
    The1100 = "1.10.0",
    The1110 = "1.11.0",
    The160 = "1.6.0",
    The170 = "1.7.0",
    The180 = "1.8.0",
    The190 = "1.9.0",
    The200 = "2.0.0",
    The204 = "2.0.4",
}
