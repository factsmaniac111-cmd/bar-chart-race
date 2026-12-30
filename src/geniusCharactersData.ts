// Auto-generated Genius Characters Popularity Bar Chart Race (2008 - 2026)
// Metric: Popularity Index (0 - 100)
// Source: User-provided CSV (genius_characters_2008_2026.csv)

export interface GeniusParticipant {
  id: string;
  name: string;
  show: string;
  imdbRating: string;
  seriesColor: string;
  color: string;
  avatar: string;
  value: number;
  rank?: number;
}

export interface GeniusStepData {
  year: number;
  endYear: number;
  durationFrames: number;
  yearLabel: string;
  eraLabel: string;
  headline: string;
  participants: GeniusParticipant[];
}

export const GENIUS_FPS = 30;
export const GENIUS_STEP_DURATION_IN_FRAMES = 240;
export const GENIUS_HOLD_END_FRAMES = 90;
export const GENIUS_OUTRO_DURATION_IN_FRAMES = 90;

export const GENIUS_STEPS_COUNT = 19;
export const GENIUS_RACE_MOTION_DURATION_FRAMES = 4320;
export const GENIUS_TOTAL_RACE_DURATION_FRAMES = 4410;
export const GENIUS_DURATION_IN_FRAMES = 4500;

export const geniusRaceData: GeniusStepData[] = [
  {
    "year": 2008,
    "endYear": 2009,
    "durationFrames": 240,
    "yearLabel": "2008",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 88,
        "rank": 1
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 82,
        "rank": 2
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 64,
        "rank": 3
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 59,
        "rank": 4
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 55,
        "rank": 5
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 46,
        "rank": 6
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 38,
        "rank": 7
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 35,
        "rank": 8
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 30,
        "rank": 9
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 18,
        "rank": 10
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 0,
        "rank": 11
      },
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 0,
        "rank": 12
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 0,
        "rank": 13
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 0,
        "rank": 14
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 0,
        "rank": 15
      }
    ]
  },
  {
    "year": 2009,
    "endYear": 2010,
    "durationFrames": 240,
    "yearLabel": "2009",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 94,
        "rank": 1
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 90,
        "rank": 2
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 85,
        "rank": 3
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 57,
        "rank": 4
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 53,
        "rank": 5
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 48,
        "rank": 6
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 47,
        "rank": 7
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 38,
        "rank": 8
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 32,
        "rank": 9
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 29,
        "rank": 10
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 18,
        "rank": 11
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 0,
        "rank": 12
      },
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 0,
        "rank": 13
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 0,
        "rank": 14
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 0,
        "rank": 15
      }
    ]
  },
  {
    "year": 2010,
    "endYear": 2011,
    "durationFrames": 240,
    "yearLabel": "2010",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 96,
        "rank": 1
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 91,
        "rank": 2
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 87,
        "rank": 3
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 84,
        "rank": 4
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 62,
        "rank": 5
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 56,
        "rank": 6
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 52,
        "rank": 7
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 48,
        "rank": 8
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 38,
        "rank": 9
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 28,
        "rank": 10
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 18,
        "rank": 11
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 0,
        "rank": 12
      },
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 0,
        "rank": 13
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 0,
        "rank": 14
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 0,
        "rank": 15
      }
    ]
  },
  {
    "year": 2011,
    "endYear": 2012,
    "durationFrames": 240,
    "yearLabel": "2011",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 93,
        "rank": 1
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 93,
        "rank": 2
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 88,
        "rank": 3
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 79,
        "rank": 4
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 74,
        "rank": 5
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 55,
        "rank": 6
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 51,
        "rank": 7
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 49,
        "rank": 8
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 42,
        "rank": 9
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 28,
        "rank": 10
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 18,
        "rank": 11
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 0,
        "rank": 12
      },
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 0,
        "rank": 13
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 0,
        "rank": 14
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 0,
        "rank": 15
      }
    ]
  },
  {
    "year": 2012,
    "endYear": 2013,
    "durationFrames": 240,
    "yearLabel": "2012",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 100,
        "rank": 1
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 89,
        "rank": 2
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 86,
        "rank": 3
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 85,
        "rank": 4
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 74,
        "rank": 5
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 54,
        "rank": 6
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 50,
        "rank": 7
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 48,
        "rank": 8
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 45,
        "rank": 9
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 30,
        "rank": 10
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 20,
        "rank": 11
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 0,
        "rank": 12
      },
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 0,
        "rank": 13
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 0,
        "rank": 14
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 0,
        "rank": 15
      }
    ]
  },
  {
    "year": 2013,
    "endYear": 2014,
    "durationFrames": 240,
    "yearLabel": "2013",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 100,
        "rank": 1
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 95,
        "rank": 2
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 84,
        "rank": 3
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 82,
        "rank": 4
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 68,
        "rank": 5
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 58,
        "rank": 6
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 55,
        "rank": 7
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 53,
        "rank": 8
      },
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 52,
        "rank": 9
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 50,
        "rank": 10
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 49,
        "rank": 11
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 46,
        "rank": 12
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 0,
        "rank": 13
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 0,
        "rank": 14
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 0,
        "rank": 15
      }
    ]
  },
  {
    "year": 2014,
    "endYear": 2015,
    "durationFrames": 240,
    "yearLabel": "2014",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 96,
        "rank": 1
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 88,
        "rank": 2
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 78,
        "rank": 3
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 78,
        "rank": 4
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 74,
        "rank": 5
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 64,
        "rank": 6
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 62,
        "rank": 7
      },
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 62,
        "rank": 8
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 52,
        "rank": 9
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 52,
        "rank": 10
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 52,
        "rank": 11
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 48,
        "rank": 12
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 45,
        "rank": 13
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 0,
        "rank": 14
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 0,
        "rank": 15
      }
    ]
  },
  {
    "year": 2015,
    "endYear": 2016,
    "durationFrames": 240,
    "yearLabel": "2015",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 86,
        "rank": 1
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 79,
        "rank": 2
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 72,
        "rank": 3
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 71,
        "rank": 4
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 71,
        "rank": 5
      },
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 68,
        "rank": 6
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 60,
        "rank": 7
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 56,
        "rank": 8
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 54,
        "rank": 9
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 50,
        "rank": 10
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 48,
        "rank": 11
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 47,
        "rank": 12
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 36,
        "rank": 13
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 0,
        "rank": 14
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 0,
        "rank": 15
      }
    ]
  },
  {
    "year": 2016,
    "endYear": 2017,
    "durationFrames": 240,
    "yearLabel": "2016",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 88,
        "rank": 1
      },
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 76,
        "rank": 2
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 73,
        "rank": 3
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 68,
        "rank": 4
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 55,
        "rank": 5
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 52,
        "rank": 6
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 51,
        "rank": 7
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 48,
        "rank": 8
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 45,
        "rank": 9
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 45,
        "rank": 10
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 44,
        "rank": 11
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 42,
        "rank": 12
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 32,
        "rank": 13
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 0,
        "rank": 14
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 0,
        "rank": 15
      }
    ]
  },
  {
    "year": 2017,
    "endYear": 2018,
    "durationFrames": 240,
    "yearLabel": "2017",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 91,
        "rank": 1
      },
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 82,
        "rank": 2
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 70,
        "rank": 3
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 70,
        "rank": 4
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 49,
        "rank": 5
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 48,
        "rank": 6
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 47,
        "rank": 7
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 46,
        "rank": 8
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 44,
        "rank": 9
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 43,
        "rank": 10
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 38,
        "rank": 11
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 38,
        "rank": 12
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 34,
        "rank": 13
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 28,
        "rank": 14
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 0,
        "rank": 15
      }
    ]
  },
  {
    "year": 2018,
    "endYear": 2019,
    "durationFrames": 240,
    "yearLabel": "2018",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 86,
        "rank": 1
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 74,
        "rank": 2
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 72,
        "rank": 3
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 68,
        "rank": 4
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 58,
        "rank": 5
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 46,
        "rank": 6
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 46,
        "rank": 7
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 45,
        "rank": 8
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 44,
        "rank": 9
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 43,
        "rank": 10
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 41,
        "rank": 11
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 36,
        "rank": 12
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 34,
        "rank": 13
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 32,
        "rank": 14
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 31,
        "rank": 15
      }
    ]
  },
  {
    "year": 2019,
    "endYear": 2020,
    "durationFrames": 240,
    "yearLabel": "2019",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 94,
        "rank": 1
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 76,
        "rank": 2
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 72,
        "rank": 3
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 72,
        "rank": 4
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 65,
        "rank": 5
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 48,
        "rank": 6
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 48,
        "rank": 7
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 46,
        "rank": 8
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 45,
        "rank": 9
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 44,
        "rank": 10
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 43,
        "rank": 11
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 40,
        "rank": 12
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 36,
        "rank": 13
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 32,
        "rank": 14
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 29,
        "rank": 15
      }
    ]
  },
  {
    "year": 2020,
    "endYear": 2021,
    "durationFrames": 240,
    "yearLabel": "2020",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 96,
        "rank": 1
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 78,
        "rank": 2
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 76,
        "rank": 3
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 70,
        "rank": 4
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 63,
        "rank": 5
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 54,
        "rank": 6
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 53,
        "rank": 7
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 49,
        "rank": 8
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 47,
        "rank": 9
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 46,
        "rank": 10
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 44,
        "rank": 11
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 42,
        "rank": 12
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 42,
        "rank": 13
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 34,
        "rank": 14
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 32,
        "rank": 15
      }
    ]
  },
  {
    "year": 2021,
    "endYear": 2022,
    "durationFrames": 240,
    "yearLabel": "2021",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 95,
        "rank": 1
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 82,
        "rank": 2
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 80,
        "rank": 3
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 80,
        "rank": 4
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 74,
        "rank": 5
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 62,
        "rank": 6
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 58,
        "rank": 7
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 57,
        "rank": 8
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 56,
        "rank": 9
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 48,
        "rank": 10
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 48,
        "rank": 11
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 46,
        "rank": 12
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 42,
        "rank": 13
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 36,
        "rank": 14
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 30,
        "rank": 15
      }
    ]
  },
  {
    "year": 2022,
    "endYear": 2023,
    "durationFrames": 240,
    "yearLabel": "2022",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 100,
        "rank": 1
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 92,
        "rank": 2
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 88,
        "rank": 3
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 72,
        "rank": 4
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 68,
        "rank": 5
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 65,
        "rank": 6
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 61,
        "rank": 7
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 61,
        "rank": 8
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 60,
        "rank": 9
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 58,
        "rank": 10
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 50,
        "rank": 11
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 49,
        "rank": 12
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 41,
        "rank": 13
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 38,
        "rank": 14
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 29,
        "rank": 15
      }
    ]
  },
  {
    "year": 2023,
    "endYear": 2024,
    "durationFrames": 240,
    "yearLabel": "2023",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 92,
        "rank": 1
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 84,
        "rank": 2
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 82,
        "rank": 3
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 78,
        "rank": 4
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 74,
        "rank": 5
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 64,
        "rank": 6
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 63,
        "rank": 7
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 62,
        "rank": 8
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 62,
        "rank": 9
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 62,
        "rank": 10
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 52,
        "rank": 11
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 52,
        "rank": 12
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 43,
        "rank": 13
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 40,
        "rank": 14
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 28,
        "rank": 15
      }
    ]
  },
  {
    "year": 2024,
    "endYear": 2025,
    "durationFrames": 240,
    "yearLabel": "2024",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 88,
        "rank": 1
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 79,
        "rank": 2
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 78,
        "rank": 3
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 78,
        "rank": 4
      },
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 72,
        "rank": 5
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 70,
        "rank": 6
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 68,
        "rank": 7
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 68,
        "rank": 8
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 66,
        "rank": 9
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 64,
        "rank": 10
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 55,
        "rank": 11
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 54,
        "rank": 12
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 49,
        "rank": 13
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 42,
        "rank": 14
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 28,
        "rank": 15
      }
    ]
  },
  {
    "year": 2025,
    "endYear": 2026,
    "durationFrames": 240,
    "yearLabel": "2025",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 88,
        "rank": 1
      },
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 86,
        "rank": 2
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 81,
        "rank": 3
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 77,
        "rank": 4
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 76,
        "rank": 5
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 76,
        "rank": 6
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 72,
        "rank": 7
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 68,
        "rank": 8
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 67,
        "rank": 9
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 65,
        "rank": 10
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 57,
        "rank": 11
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 55,
        "rank": 12
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 50,
        "rank": 13
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 43,
        "rank": 14
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 27,
        "rank": 15
      }
    ]
  },
  {
    "year": 2026,
    "endYear": 2026,
    "durationFrames": 0,
    "yearLabel": "2026",
    "eraLabel": "",
    "headline": "Most Popular Genius Characters (2008–2026)",
    "participants": [
      {
        "id": "dexter_morgan",
        "name": "Dexter Morgan",
        "show": "Dexter",
        "imdbRating": "8.6",
        "seriesColor": "#dc2626",
        "color": "#ef4444",
        "avatar": "genius_characters/dexter_morgan.jpg",
        "value": 86,
        "rank": 1
      },
      {
        "id": "thomas_shelby",
        "name": "Thomas Shelby",
        "show": "Peaky Blinders",
        "imdbRating": "8.8",
        "seriesColor": "#0f172a",
        "color": "#334155",
        "avatar": "genius_characters/thomas_shelby.jpg",
        "value": 84,
        "rank": 2
      },
      {
        "id": "patrick_jane",
        "name": "Patrick Jane",
        "show": "The Mentalist",
        "imdbRating": "8.2",
        "seriesColor": "#c2410c",
        "color": "#f59e0b",
        "avatar": "genius_characters/patrick_jane.jpg",
        "value": 79,
        "rank": 3
      },
      {
        "id": "sherlock_holmes",
        "name": "Sherlock Holmes",
        "show": "BBC Sherlock",
        "imdbRating": "9.0",
        "seriesColor": "#0369a1",
        "color": "#0ea5e9",
        "avatar": "genius_characters/sherlock_holmes.jpg",
        "value": 76,
        "rank": 4
      },
      {
        "id": "saul_goodman",
        "name": "Saul Goodman",
        "show": "Better Call Saul",
        "imdbRating": "9.0",
        "seriesColor": "#a16207",
        "color": "#eab308",
        "avatar": "genius_characters/saul_goodman.jpg",
        "value": 75,
        "rank": 5
      },
      {
        "id": "walter_white",
        "name": "Walter White",
        "show": "Breaking Bad",
        "imdbRating": "9.5",
        "seriesColor": "#3f6212",
        "color": "#84cc16",
        "avatar": "genius_characters/walter_white.jpg",
        "value": 74,
        "rank": 6
      },
      {
        "id": "light_yagami",
        "name": "Light Yagami",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#991b1b",
        "avatar": "genius_characters/light_yagami.png",
        "value": 69,
        "rank": 7
      },
      {
        "id": "joe_goldberg",
        "name": "Joe Goldberg",
        "show": "You",
        "imdbRating": "7.6",
        "seriesColor": "#be185d",
        "color": "#ec4899",
        "avatar": "genius_characters/joe_goldberg.jpg",
        "value": 68,
        "rank": 8
      },
      {
        "id": "l_lawliet",
        "name": "L Lawliet",
        "show": "Death Note",
        "imdbRating": "8.9",
        "seriesColor": "#6b21a8",
        "color": "#64748b",
        "avatar": "genius_characters/l_lawliet.png",
        "value": 66,
        "rank": 9
      },
      {
        "id": "ayanokoji_kiyotaka",
        "name": "Ayanokoji Kiyotaka",
        "show": "Classroom of the Elite",
        "imdbRating": "7.7",
        "seriesColor": "#7c3aed",
        "color": "#a855f7",
        "avatar": "genius_characters/ayanokoji_kiyotaka.png",
        "value": 65,
        "rank": 10
      },
      {
        "id": "gregory_house",
        "name": "Gregory House",
        "show": "House M.D.",
        "imdbRating": "8.7",
        "seriesColor": "#1d4ed8",
        "color": "#3b82f6",
        "avatar": "genius_characters/gregory_house.jpg",
        "value": 56,
        "rank": 11
      },
      {
        "id": "hannibal_lecter",
        "name": "Hannibal Lecter",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#7f1d1d",
        "avatar": "genius_characters/hannibal_lecter.jpg",
        "value": 56,
        "rank": 12
      },
      {
        "id": "rust_cohle",
        "name": "Rust Cohle",
        "show": "True Detective",
        "imdbRating": "8.9",
        "seriesColor": "#44403c",
        "color": "#78716c",
        "avatar": "genius_characters/rust_cohle.png",
        "value": 48,
        "rank": 13
      },
      {
        "id": "will_graham",
        "name": "Will Graham",
        "show": "Hannibal",
        "imdbRating": "8.5",
        "seriesColor": "#881337",
        "color": "#475569",
        "avatar": "genius_characters/will_graham.jpg",
        "value": 44,
        "rank": 14
      },
      {
        "id": "shawn_spencer",
        "name": "Shawn Spencer",
        "show": "Psych",
        "imdbRating": "8.4",
        "seriesColor": "#047857",
        "color": "#10b981",
        "avatar": "genius_characters/shawn_spencer.jpg",
        "value": 27,
        "rank": 15
      }
    ]
  }
];
