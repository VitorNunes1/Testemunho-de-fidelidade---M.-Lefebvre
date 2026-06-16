export interface TimelineEvent {
  year: string;
  title: string;
  text: string;
  quote?: string;
}

export interface InfoCard {
  title: string;
  text: string;
}

export interface Continent {
  id: string;
  name: string;
  blurb: string;
  stats: { label: string; value: string }[];
}

export interface SeminaryCard {
  name: string;
  place: string;
  founded: string;
  history: string;
  facts: string[];
}

export interface LibraryDoc {
  title: string;
  category: string;
  year: string;
  summary: string;
  author?: string;
  excerpt?: string;
  source?: string;
}

export interface Quote {
  text: string;
  source: string;
}

export interface ChronologyEvent {
  year: string;
  decade: string;
  title: string;
  text: string;
}

export interface WisdomQuote {
  text: string;
  author: string;
  source: string;
}

export interface Dictionary {
  meta: { title: string; description: string };
  splash: {
    kicker: string;
    headings: string[];
    prompt: string;
    enter: string;
    note: string;
  };
  nav: {
    home: string;
    biography: string;
    crisis: string;
    founding: string;
    mission: string;
    seminaries: string;
    gallery: string;
    library: string;
    quotes: string;
    chronology: string;
    legacy: string;
    changeLanguage: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    motto: string;
    stats: { label: string; value: number; suffix?: string }[];
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
  };
  bio: {
    kicker: string;
    heading: string;
    intro: string;
    events: TimelineEvent[];
  };
  crisis: {
    kicker: string;
    heading: string;
    intro: string;
    cards: InfoCard[];
    closing: string;
  };
  founding: {
    kicker: string;
    heading: string;
    intro: string;
    paragraphs: string[];
    pillars: InfoCard[];
  };
  mission: {
    kicker: string;
    heading: string;
    intro: string;
    continents: Continent[];
    hint: string;
  };
  seminaries: {
    kicker: string;
    heading: string;
    intro: string;
    cards: SeminaryCard[];
    foundedLabel: string;
  };
  gallery: {
    kicker: string;
    heading: string;
    intro: string;
    categories: { id: string; label: string }[];
    all: string;
  };
  library: {
    kicker: string;
    heading: string;
    intro: string;
    searchPlaceholder: string;
    allCategories: string;
    empty: string;
    docs: LibraryDoc[];
    read: string;
    authorLabel: string;
    sourceLabel: string;
    resultsLabel: string;
    close: string;
  };
  quotes: {
    kicker: string;
    heading: string;
    items: Quote[];
  };
  chronology: {
    kicker: string;
    heading: string;
    intro: string;
    events: ChronologyEvent[];
  };
  wisdom: WisdomQuote[];
  legacy: {
    kicker: string;
    heading: string;
    intro: string;
    metrics: { label: string; value: number; suffix?: string }[];
    closing: string;
  };
  footer: {
    about: string;
    columns: { title: string; links: string[] }[];
    motto: string;
    mottoTranslation: string;
    rights: string;
    disclaimer: string;
  };
}
