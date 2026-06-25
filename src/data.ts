export interface SurveyEntry {
  name: string;
  votes: number;
  percentage: number;
}

export interface SurveyCategory {
  id: string;
  title: string;
  icon: string;
  tags: string[]; // for filtering (e.g. 'schule', 'vibe', 'zukunft', 'funny')
  description: string;
  data: SurveyEntry[];
}

export interface DuoEntry {
  partner1: string;
  partner2: string;
  votes: number;
  percentage: number;
}

export interface TeacherRating {
  name: string;
  votes: number;
}

export interface DeptSubjectRating {
  subject: string;
  votes: number;
}

export interface DeptTeacherRating {
  teacher: string;
  votes: number;
}

export interface DeptData {
  lieblingsfach: DeptSubjectRating[];
  hassfach: DeptSubjectRating[];
  hausaufgaben: DeptTeacherRating[];
  chiller: DeptTeacherRating[];
}

export interface HeightPerson {
  name: string;
  height: number;
}

export interface AgePerson {
  name: string;
  birthday: string; // DD.MM.YYYY
}

export const SURVEY_DATA: SurveyCategory[] = [
  {
    id: "zu-spaet",
    title: "Wer ist immer zu spät?",
    icon: "Clock",
    tags: ["schule", "alltag"],
    description: "Der Wecker klingelt um 7:00 Uhr, aber manche leben in ihrer eigenen Zeitzone.",
    data: [
      { name: "Lara T", votes: 6, percentage: 26.1 },
      { name: "Zehra", votes: 4, percentage: 17.4 },
      { name: "Leon", votes: 4, percentage: 17.4 },
      { name: "Natasza", votes: 3, percentage: 13.0 },
      { name: "Nele", votes: 1, percentage: 4.3 },
      { name: "Dominik", votes: 1, percentage: 4.3 },
      { name: "Zaid", votes: 1, percentage: 4.3 },
      { name: "Miguel", votes: 1, percentage: 4.3 },
      { name: "Jamelia", votes: 1, percentage: 4.3 },
      { name: "Anastasia", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "nie-da",
    title: "Wer ist nie da?",
    icon: "Ghost",
    tags: ["schule", "funny"],
    description: "Gerüchten zufolge existieren sie, gesehen hat sie jedoch selten jemand.",
    data: [
      { name: "Kolibrid", votes: 17, percentage: 73.9 },
      { name: "Zaid", votes: 4, percentage: 17.4 },
      { name: "Leon", votes: 2, percentage: 8.7 }
    ]
  },
  {
    id: "streber",
    title: "Streber",
    icon: "GraduationCap",
    tags: ["schule", "performance"],
    description: "Die Elite von morgen. Hausaufgaben? Schon am Vortag fertig.",
    data: [
      { name: "Anastasia", votes: 12, percentage: 52.2 },
      { name: "Lara B", votes: 7, percentage: 30.4 },
      { name: "Cem", votes: 3, percentage: 13.0 },
      { name: "Pauline", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "nervt-lehrer",
    title: "Nervt den Lehrer am meisten",
    icon: "FlameKindling",
    tags: ["schule", "chaotisch"],
    description: "Mutig oder einfach nur ungeduldig? Die Nerven der Lehrkräfte werden hier geprüft.",
    data: [
      { name: "Luca", votes: 16, percentage: 69.6 },
      { name: "Leon", votes: 4, percentage: 17.4 },
      { name: "Lara T", votes: 2, percentage: 8.7 },
      { name: "Zaid", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "klassenclown",
    title: "Klassenclown",
    icon: "SmileActive",
    tags: ["vibe", "funny"],
    description: "Bringt die ganze Klasse zum Lachen, selbst wenn es gerade unpassend ist.",
    data: [
      { name: "Luca", votes: 16, percentage: 69.6 },
      { name: "Leon", votes: 5, percentage: 21.7 },
      { name: "Leonie", votes: 1, percentage: 4.3 },
      { name: "Cem", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "kleidungsstil",
    title: "Bester Kleidungsstil",
    icon: "Shirt",
    tags: ["vibe", "style"],
    description: "Der Flur der FOS13 ist ihr persönlicher Laufsteg. Immer top gestylt.",
    data: [
      { name: "Amelie", votes: 6, percentage: 26.1 },
      { name: "Lola", votes: 5, percentage: 21.7 },
      { name: "Anastasia", votes: 4, percentage: 17.4 },
      { name: "Cem", votes: 2, percentage: 8.7 },
      { name: "Leon", votes: 2, percentage: 8.7 },
      { name: "Pauline", votes: 2, percentage: 8.7 },
      { name: "Lara T", votes: 1, percentage: 4.3 },
      { name: "Kolibrid", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "sportlichsten",
    title: "Am sportlichsten",
    icon: "Dumbbell",
    tags: ["alltag", "performance"],
    description: "Egal ob Gym, Fußball oder Schulsport – sie rennen allen davon.",
    data: [
      { name: "Cem", votes: 18, percentage: 78.3 },
      { name: "Christopher", votes: 3, percentage: 13.0 },
      { name: "Leon", votes: 1, percentage: 4.3 },
      { name: "Dominik", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "kuenstler",
    title: "Beste/r Künstler/in",
    icon: "Palette",
    tags: ["vibe", "gta"],
    description: "Kreative Köpfe, die das Leben bunter machen und grandiose Kunstwerke erschaffen.",
    data: [
      { name: "Kenai", votes: 5, percentage: 21.7 },
      { name: "Yannick", votes: 4, percentage: 17.4 },
      { name: "Lola", votes: 4, percentage: 17.4 },
      { name: "Natasza", votes: 3, percentage: 13.0 },
      { name: "Pauline", votes: 3, percentage: 13.0 },
      { name: "Nele", votes: 1, percentage: 4.3 },
      { name: "Lara B", votes: 1, percentage: 4.3 },
      { name: "Leon", votes: 1, percentage: 4.3 },
      { name: "Emily", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "chatgpt",
    title: "ChatGPT Meister",
    icon: "Cpu",
    tags: ["schule", "ita", "funny"],
    description: "Wer braucht schon selbst geschriebene Texte, wenn die KI das in 2 Sekunden regelt?",
    data: [
      { name: "Luca", votes: 11, percentage: 47.8 },
      { name: "Zaid", votes: 4, percentage: 17.4 },
      { name: "Nele", votes: 4, percentage: 17.4 },
      { name: "Adam", votes: 2, percentage: 8.7 },
      { name: "Genesis", votes: 1, percentage: 4.3 },
      { name: "Christopher", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "lehrerliebling",
    title: "Lehrerliebling",
    icon: "HeartHandshake",
    tags: ["schule", "performance"],
    description: "Immer ein Lächeln für die Lehrer parat und perfekte Noten im Heft.",
    data: [
      { name: "Anastasia", votes: 11, percentage: 47.8 },
      { name: "Cem", votes: 10, percentage: 43.5 },
      { name: "Yannick", votes: 1, percentage: 4.3 },
      { name: "Pauline", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "essensliebhaber",
    title: "Essensliebhaber",
    icon: "Utensils",
    tags: ["alltag", "funny"],
    description: "Die Schultasche besteht zur Hälfte aus Proviant. Gegessen wird immer und überall.",
    data: [
      { name: "Luca", votes: 7, percentage: 30.4 },
      { name: "Cem", votes: 6, percentage: 26.1 },
      { name: "Lara B", votes: 2, percentage: 8.7 },
      { name: "Zaid", votes: 2, percentage: 8.7 },
      { name: "Anastasia", votes: 1, percentage: 4.3 },
      { name: "Zehra", votes: 1, percentage: 4.3 },
      { name: "Anissa", votes: 1, percentage: 4.3 },
      { name: "Lara T", votes: 1, percentage: 4.3 },
      { name: "Christopher", votes: 1, percentage: 4.3 },
      { name: "Dominik", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "spickmeister",
    title: "Spickmeister",
    icon: "Eye",
    tags: ["schule", "chaotisch"],
    description: "Meisterhafte Täuschungskunst. Ihre Arbeiten sind Kunstwerke der Spickzettel-Logistik.",
    data: [
      { name: "Leonie", votes: 14, percentage: 60.9 },
      { name: "Lara T", votes: 5, percentage: 21.7 },
      { name: "Lara B", votes: 2, percentage: 8.7 },
      { name: "Dominik", votes: 1, percentage: 4.3 },
      { name: "Christopher", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "erfolgreichsten",
    title: "Wird am erfolgreichsten",
    icon: "TrendingUp",
    tags: ["zukunft", "performance"],
    description: "Die zukünftigen CEOs, Millionäre und Pioniere unserer Klasse.",
    data: [
      { name: "Anastasia", votes: 10, percentage: 43.5 },
      { name: "Lara B", votes: 4, percentage: 17.4 },
      { name: "Cem", votes: 2, percentage: 8.7 },
      { name: "Adam", votes: 1, percentage: 4.3 },
      { name: "Anissa", votes: 1, percentage: 4.3 },
      { name: "Sven", votes: 1, percentage: 4.3 },
      { name: "Christopher", votes: 1, percentage: 4.3 },
      { name: "Pauline", votes: 1, percentage: 4.3 },
      { name: "Leon", votes: 1, percentage: 4.3 },
      { name: "Luca", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "kind-anvertrauen",
    title: "Würde ich mein Kind anvertrauen",
    icon: "Baby",
    tags: ["zukunft", "alltag"],
    description: "Verantwortungsvoll, warmherzig und immer zuverlässig.",
    data: [
      { name: "Katrin", votes: 5, percentage: 21.7 },
      { name: "Anissa", votes: 3, percentage: 13.0 },
      { name: "Anastasia", votes: 2, percentage: 8.7 },
      { name: "Pauline", votes: 2, percentage: 8.7 },
      { name: "Cem", votes: 2, percentage: 8.7 },
      { name: "Christopher", votes: 2, percentage: 8.7 },
      { name: "Amelie", votes: 1, percentage: 4.3 },
      { name: "Emily", votes: 1, percentage: 4.3 },
      { name: "Lola", votes: 1, percentage: 4.3 },
      { name: "Zaid", votes: 1, percentage: 4.3 },
      { name: "Kenai", votes: 1, percentage: 4.3 },
      { name: "Lara T", votes: 1, percentage: 4.3 },
      { name: "Sven", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "kind-nicht-anvertrauen",
    title: "Würde ich mein Kind NICHT anvertrauen",
    icon: "Skull",
    tags: ["zukunft", "funny", "chaotisch"],
    description: "Hier herrscht absolutes Chaos. Kinder würden wohl eher die Bude abreißen.",
    data: [
      { name: "Zaid", votes: 9, percentage: 39.1 },
      { name: "Luca", votes: 4, percentage: 17.4 },
      { name: "Lara T", votes: 4, percentage: 17.4 },
      { name: "Harun", votes: 2, percentage: 8.7 },
      { name: "Dominik", votes: 2, percentage: 8.7 },
      { name: "Zehra", votes: 1, percentage: 4.3 },
      { name: "Jamelia", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "drama",
    title: "Drama Queen / King",
    icon: "Crown",
    tags: ["vibe", "funny"],
    description: "Kleine Dinge werden zu Oscar-reifen Spielfilmen aufgeblasen.",
    data: [
      { name: "Nele", votes: 8, percentage: 34.8 },
      { name: "Anissa", votes: 3, percentage: 13.0 },
      { name: "Lara T", votes: 2, percentage: 8.7 },
      { name: "Jamelia", votes: 2, percentage: 8.7 },
      { name: "Luca", votes: 2, percentage: 8.7 },
      { name: "Leon", votes: 2, percentage: 8.7 },
      { name: "Leonie", votes: 1, percentage: 4.3 },
      { name: "Genesis", votes: 1, percentage: 4.3 },
      { name: "Anastasia", votes: 1, percentage: 4.3 },
      { name: "Zaid", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "lauteste",
    title: "Lauteste/r",
    icon: "Volume2",
    tags: ["vibe", "chaotisch"],
    description: "Lautstärkenregler? Existiert bei ihnen einfach nicht. Man hört sie schon aus 3km Entfernung.",
    data: [
      { name: "Luca", votes: 18, percentage: 78.3 },
      { name: "Leon", votes: 2, percentage: 8.7 },
      { name: "Lara T", votes: 1, percentage: 4.3 },
      { name: "Christopher", votes: 1, percentage: 4.3 },
      { name: "Nele", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "leiseste",
    title: "Leiseste/r",
    icon: "VolumeX",
    tags: ["vibe"],
    description: "In der Ruhe liegt die Kraft. Fallen in der Klasse kaum auf, sind dafür super Zuhörer.",
    data: [
      { name: "Pauline", votes: 11, percentage: 47.8 },
      { name: "Emily", votes: 8, percentage: 34.8 },
      { name: "Miguel", votes: 2, percentage: 8.7 },
      { name: "Zehra", votes: 1, percentage: 4.3 },
      { name: "Kenai", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "kriminell",
    title: "Wird später kriminell",
    icon: "ShieldAlert",
    tags: ["zukunft", "funny", "chaotisch"],
    description: "Sie kennen jede Lücke im System. Hoffen wir, dass sie auf dem legalen Pfad bleiben!",
    data: [
      { name: "Leon", votes: 9, percentage: 39.1 },
      { name: "Zaid", votes: 3, percentage: 13.0 },
      { name: "Luca", votes: 2, percentage: 8.7 },
      { name: "Christopher", votes: 2, percentage: 8.7 },
      { name: "Dominik", votes: 2, percentage: 8.7 },
      { name: "Adam", votes: 1, percentage: 4.3 },
      { name: "Sven", votes: 1, percentage: 4.3 },
      { name: "Natasza", votes: 1, percentage: 4.3 },
      { name: "Harun", votes: 1, percentage: 4.3 },
      { name: "Cem", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "beruehmt",
    title: "Wird später berühmt",
    icon: "Sparkles",
    tags: ["zukunft", "style"],
    description: "Roter Teppich, Autogramme und Kameras. Wir können sagen, wir kannten sie aus der Schule.",
    data: [
      { name: "Anastasia", votes: 5, percentage: 21.7 },
      { name: "Leon", votes: 3, percentage: 13.0 },
      { name: "Amelie", votes: 2, percentage: 8.7 },
      { name: "Cem", votes: 2, percentage: 8.7 },
      { name: "Lara B", votes: 2, percentage: 8.7 },
      { name: "Yannick", votes: 2, percentage: 8.7 },
      { name: "Adam", votes: 1, percentage: 4.3 },
      { name: "Miguel", votes: 1, percentage: 4.3 },
      { name: "Katrin", votes: 1, percentage: 4.3 },
      { name: "Lara T", votes: 1, percentage: 4.3 },
      { name: "Nele", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "eltern",
    title: "Wird als erstes Mutter/Vater",
    icon: "Heart",
    tags: ["zukunft", "alltag"],
    description: "Familienplanung fängt bei ihnen gedanklich schon an. Die treusorgenden Seelen.",
    data: [
      { name: "Christopher", votes: 6, percentage: 26.1 },
      { name: "Anastasia", votes: 4, percentage: 17.4 },
      { name: "Zaid", votes: 3, percentage: 13.0 },
      { name: "Katrin", votes: 3, percentage: 13.0 },
      { name: "Cem", votes: 2, percentage: 8.7 },
      { name: "Lola", votes: 2, percentage: 8.7 },
      { name: "Dominik", votes: 1, percentage: 4.3 },
      { name: "Anissa", votes: 1, percentage: 4.3 },
      { name: "Sven", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "schlaeft",
    title: "Schläft am häufigsten",
    icon: "Moon",
    tags: ["alltag", "funny"],
    description: "Der Unterricht wird zum gemütlichen Schlaflager umfunktioniert.",
    data: [
      { name: "Miguel", votes: 14, percentage: 60.9 },
      { name: "Zaid", votes: 8, percentage: 34.8 },
      { name: "Leonie", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "klo-chiller",
    title: "Klo-Chiller",
    icon: "Bath",
    tags: ["alltag", "funny"],
    description: "Wenn die Stunde langweilig wird, hilft nur eine 'Auszeit' auf dem stillen Örtchen.",
    data: [
      { name: "Zaid", votes: 10, percentage: 43.5 },
      { name: "Cem", votes: 5, percentage: 21.7 },
      { name: "Lola", votes: 3, percentage: 13.0 },
      { name: "Katrin", votes: 2, percentage: 8.7 },
      { name: "Kolibrid", votes: 1, percentage: 4.3 },
      { name: "Jamelia", votes: 1, percentage: 4.3 },
      { name: "Miguel", votes: 1, percentage: 4.3 }
    ]
  },
  {
    id: "quasseltante",
    title: "Größte Quasseltante",
    icon: "MessageSquare",
    tags: ["vibe", "chaotisch"],
    description: "Sie reden schneller als ihr Schatten. Stille gibt es in ihrer Gegenwart nicht.",
    data: [
      { name: "Nele", votes: 8, percentage: 34.8 },
      { name: "Luca", votes: 7, percentage: 30.4 },
      { name: "Lara B", votes: 1, percentage: 4.3 },
      { name: "Christopher", votes: 1, percentage: 4.3 },
      { name: "Lara T", votes: 1, percentage: 4.3 },
      { name: "Leonie", votes: 1, percentage: 4.3 },
      { name: "Anissa", votes: 1, percentage: 4.3 },
      { name: "Katrin", votes: 1, percentage: 4.3 },
      { name: "Jamelia", votes: 1, percentage: 4.3 },
      { name: "Anastasia", votes: 1, percentage: 4.3 }
    ]
  }
];

export const DUOS: { boyDuos: DuoEntry[]; girlDuos: DuoEntry[] } = {
  boyDuos: [
    { partner1: "Luca", partner2: "Christopher", votes: 16, percentage: 69.6 },
    { partner1: "Adam", partner2: "Leon", votes: 3, percentage: 13.0 },
    { partner1: "Dominik", partner2: "Miguel", votes: 1, percentage: 4.3 },
    { partner1: "Luca", partner2: "Harun", votes: 1, percentage: 4.3 },
    { partner1: "Luca", partner2: "ChatGPT", votes: 1, percentage: 4.3 }
  ],
  girlDuos: [
    { partner1: "Leonie", partner2: "Lara B", votes: 8, percentage: 34.8 },
    { partner1: "Anastasia", partner2: "Jamelia", votes: 6, percentage: 26.1 },
    { partner1: "Emily", partner2: "Angelina", votes: 4, percentage: 17.4 },
    { partner1: "Natasza", partner2: "Pauline", votes: 2, percentage: 8.7 },
    { partner1: "Lara T", partner2: "Zehra", votes: 1, percentage: 4.3 },
    { partner1: "Leonie", partner2: "Harun", votes: 1, percentage: 4.3 }
  ]
};

export const TEACHER_SECRET_CRUSH: TeacherRating[] = [
  { name: "Herr Derichs", votes: 2 },
  { name: "Frau Wiese", votes: 2 },
  { name: "Frau Bartenstein", votes: 1 },
  { name: "Frau Rothkirsch", votes: 1 },
  { name: "Frau Gräf", votes: 1 },
  { name: "Frau Tesoli", votes: 1 },
  { name: "Frau von Hallen", votes: 1 },
  { name: "Herr Huppertz", votes: 1 },
  { name: "Frau Garcia", votes: 1 },
  { name: "Frau Meurers", votes: 1 }
];

export const ITA_DATA: DeptData = {
  lieblingsfach: [
    { subject: "Englisch", votes: 3 },
    { subject: "Elektrotechnik", votes: 2 },
    { subject: "Datentechnik", votes: 1 },
    { subject: "Sport", votes: 1 },
    { subject: "Mathe", votes: 1 }
  ],
  hassfach: [
    { subject: "Englisch", votes: 2 },
    { subject: "Deutsch", votes: 1 }
  ],
  hausaufgaben: [
    { teacher: "Frau Garcia", votes: 3 },
    { teacher: "Herr Fertig", votes: 2 }
  ],
  chiller: [
    { teacher: "Herr Derichs", votes: 3 },
    { teacher: "Frau Meurers", votes: 1 },
    { teacher: "Herr Große", votes: 1 }
  ]
};

export const GTA_DATA: DeptData = {
  lieblingsfach: [
    { subject: "Mathe", votes: 7 },
    { subject: "Kunst", votes: 4 },
    { subject: "Sport", votes: 2 },
    { subject: "Englisch", votes: 2 },
    { subject: "Gestaltungstechnik", votes: 1 },
    { subject: "Deutsch", votes: 1 }
  ],
  hassfach: [
    { subject: "Spanisch", votes: 2 },
    { subject: "Deutsch", votes: 2 },
    { subject: "Sport", votes: 2 },
    { subject: "Physik", votes: 2 },
    { subject: "Mathe", votes: 2 },
    { subject: "Mediendesign", votes: 2 },
    { subject: "Gesellschaftslehre", votes: 2 },
    { subject: "Wirtschaftslehre", votes: 1 },
    { subject: "Englisch", votes: 1 }
  ],
  hausaufgaben: [
    { teacher: "Herr Fertig", votes: 12 },
    { teacher: "Frau Konrad", votes: 2 },
    { teacher: "Frau Garcia", votes: 1 },
    { teacher: "Herr Große", votes: 1 },
    { teacher: "Frau Schweres", votes: 2 }
  ],
  chiller: [
    { teacher: "Herr Derichs", votes: 8 },
    { teacher: "Herr Meer", votes: 6 },
    { teacher: "Herr Große", votes: 2 },
    { teacher: "Frau Strauch", votes: 1 },
    { teacher: "Herr Huppertz", votes: 1 }
  ]
};

export const GROESSENRANKING: HeightPerson[] = [
  { name: "Christopher", height: 193 },
  { name: "Luca", height: 192 },
  { name: "Zaid", height: 186 },
  { name: "Miguel", height: 185 },
  { name: "Adam", height: 182 },
  { name: "Nele", height: 180 },
  { name: "Cem", height: 180 },
  { name: "Kenai", height: 177 },
  { name: "Yannick", height: 176 },
  { name: "Anissa", height: 172 },
  { name: "Natasza", height: 170 },
  { name: "Dominik", height: 169 },
  { name: "Leonie", height: 167 },
  { name: "Pauline", height: 166 },
  { name: "Jamelia", height: 166 },
  { name: "Katrin", height: 165 },
  { name: "Angelina", height: 165 },
  { name: "Amelie", height: 164 },
  { name: "Anastasia", height: 164 },
  { name: "Lara B", height: 163 },
  { name: "Lola", height: 161 },
  { name: "Zehra", height: 155 },
  { name: "Genesis", height: 152 }
];

export const ALTERSRANKING: AgePerson[] = [
  { name: "Christopher", birthday: "19.03.2000" },
  { name: "Cem", birthday: "30.12.2002" },
  { name: "Dominik", birthday: "15.09.2002" },
  { name: "Genesis", birthday: "30.04.2003" },
  { name: "Miguel", birthday: "25.11.2004" },
  { name: "Nele", birthday: "02.09.2004" },
  { name: "Zaid", birthday: "06.09.2004" },
  { name: "Jamelia", birthday: "24.01.2005" },
  { name: "Natasza", birthday: "03.08.2005" },
  { name: "Kenai", birthday: "09.07.2005" },
  { name: "Yannick", birthday: "07.09.2005" },
  { name: "Leonie", birthday: "17.09.2005" },
  { name: "Zehra", birthday: "20.12.2005" },
  { name: "Angelina", birthday: "21.10.2005" },
  { name: "Adam", birthday: "23.02.2006" },
  { name: "Katrin", birthday: "05.01.2006" },
  { name: "Anissa", birthday: "06.01.2006" },
  { name: "Pauline", birthday: "28.03.2006" },
  { name: "Genesis", birthday: "30.04.2006" },
  { name: "Lara B", birthday: "01.06.2006" },
  { name: "Anastasia", birthday: "16.06.2006" },
  { name: "Amelie", birthday: "01.07.2006" },
  { name: "Luca", birthday: "10.05.2006" },
  { name: "Lola", birthday: "23.08.2006" }
];
