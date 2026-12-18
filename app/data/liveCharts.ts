// GENERATED FILE — do not edit by hand.
// Rebuilt hourly by scripts/build-live-charts.mjs from kworb's artist page.
//
// PLATFORM chart data: where each release is sitting RIGHT NOW on Spotify,
// Apple Music, iTunes, Deezer, Shazam and YouTube country charts. This is not
// official-chart data — app/data/charts.ts holds the official national peaks
// that feed the site's headline totals, and the two are kept apart on purpose.

export interface LiveEntry {
  country: string; // ISO alpha-2
  name: string;
  position: number;
  // Movement against the chart's previous edition: 0 = no change, null = the
  // source flagged a new/re-entry, absent = the source reports no movement for
  // this platform at all (YouTube). Absent and null are different facts.
  movement?: number | null;
  /** Why there is no movement: the source flagged a new entry or a re-entry. */
  status?: "new" | "re";
}

export interface LivePlatform {
  platform: string;
  numberOnes: number;
  entries: LiveEntry[];
}

export interface LiveRelease {
  title: string;
  kind: "song" | "album";
  platforms: LivePlatform[];
}

/** When this snapshot was taken (ISO date). */
export const liveChartsUpdated = "2026-12-18";

/** Every platform represented in the current snapshot. */
export const livePlatforms: string[] = ["Apple Music","Deezer","Shazam","Spotify","YouTube","iTunes"];

export const liveCharts: LiveRelease[] = [
  {
    "title": "Dai Dai",
    "platforms": [
      {
        "platform": "YouTube",
        "numberOnes": 11,
        "entries": [
          {
            "country": "AT",
            "name": "Austria",
            "position": 1,
            "movement": 0
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 1,
            "movement": 0
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 1,
            "movement": 0
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 1,
            "movement": 0
          },
          {
            "country": "IS",
            "name": "Iceland",
            "position": 1,
            "movement": 0
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 1,
            "movement": 0
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 1,
            "movement": 0
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 1,
            "movement": 1
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 1,
            "movement": 0
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 1,
            "movement": 0
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 1,
            "movement": 0
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 2,
            "movement": 2
          },
          {
            "country": "FR",
            "name": "France",
            "position": 2,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 2,
            "movement": 0
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 2,
            "movement": 0
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 2,
            "movement": 2
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 2,
            "movement": 1
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 2,
            "movement": 1
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 3,
            "movement": 0
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 3,
            "movement": 2
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 3,
            "movement": -2
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 3,
            "movement": 1
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 3,
            "movement": -1
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 3,
            "movement": 0
          },
          {
            "country": "US",
            "name": "United States",
            "position": 3,
            "movement": 1
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 4,
            "movement": -1
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 4,
            "movement": 4
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 4,
            "movement": 0
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 4,
            "movement": -1
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 4,
            "movement": -1
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 4,
            "movement": 0
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 5,
            "movement": 0
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 5,
            "movement": -3
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 6,
            "movement": -1
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 6,
            "movement": -1
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 6,
            "movement": 0
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 6,
            "movement": -1
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 6,
            "movement": -1
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 7,
            "movement": -1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 7,
            "movement": 0
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 7,
            "movement": -1
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 8,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 8,
            "movement": -1
          },
          {
            "country": "VE",
            "name": "Venezuela",
            "position": 8,
            "movement": 0
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 9,
            "movement": -4
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 9,
            "movement": -2
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 10,
            "movement": -2
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 10,
            "movement": 0
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 11,
            "movement": -3
          },
          {
            "country": "GE",
            "name": "Georgia",
            "position": 11,
            "movement": -4
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 12,
            "movement": -9
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 12,
            "movement": -2
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 12,
            "movement": -8
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 12,
            "movement": -1
          },
          {
            "country": "MD",
            "name": "Moldova",
            "position": 12,
            "movement": 1
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 12,
            "movement": -2
          },
          {
            "country": "CD",
            "name": "Dem. Rep. of the Congo",
            "position": 14,
            "movement": -1
          },
          {
            "country": "PA",
            "name": "Panama",
            "position": 14,
            "movement": -5
          },
          {
            "country": "TN",
            "name": "Tunisia",
            "position": 15,
            "movement": -1
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 16,
            "movement": -4
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 16,
            "movement": -3
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 17,
            "movement": 3
          },
          {
            "country": "AL",
            "name": "Albania",
            "position": 18,
            "movement": 1
          },
          {
            "country": "MK",
            "name": "North Macedonia",
            "position": 18,
            "movement": -6
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 18,
            "movement": null,
            "status": "re"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 18,
            "movement": 3
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 19,
            "movement": -3
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 20,
            "movement": -5
          },
          {
            "country": "YE",
            "name": "Yemen",
            "position": 20,
            "movement": -4
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 22,
            "movement": -6
          },
          {
            "country": "RS",
            "name": "Serbia",
            "position": 24,
            "movement": 1
          },
          {
            "country": "CL",
            "name": "Chile",
            "position": 25,
            "movement": -5
          },
          {
            "country": "EC",
            "name": "Ecuador",
            "position": 25,
            "movement": -5
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 27,
            "movement": -2
          },
          {
            "country": "CR",
            "name": "Costa Rica",
            "position": 28,
            "movement": -5
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 30,
            "movement": -8
          },
          {
            "country": "NI",
            "name": "Nicaragua",
            "position": 31,
            "movement": -2
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 31,
            "movement": -4
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 32,
            "movement": -6
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 34,
            "movement": -7
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 35,
            "movement": -5
          },
          {
            "country": "PE",
            "name": "Peru",
            "position": 36,
            "movement": -6
          },
          {
            "country": "AR",
            "name": "Argentina",
            "position": 41,
            "movement": -4
          },
          {
            "country": "SV",
            "name": "El Salvador",
            "position": 45,
            "movement": -11
          },
          {
            "country": "MX",
            "name": "Mexico",
            "position": 48,
            "movement": -9
          },
          {
            "country": "DO",
            "name": "Dominican Republic",
            "position": 49,
            "movement": 1
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 17,
            "movement": 4
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 37,
            "movement": 0
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 40,
            "movement": 0
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 45,
            "movement": 3
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 55,
            "movement": 28
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 58,
            "movement": 76
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 65,
            "movement": 7
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 68,
            "movement": -1
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 78,
            "movement": -4
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 78,
            "movement": 35
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 84,
            "movement": 0
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 86,
            "movement": 0
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 88,
            "movement": -9
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 90,
            "movement": -6
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 92,
            "movement": -33
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 94,
            "movement": 0
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 102,
            "movement": -10
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 113,
            "movement": -27
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 124,
            "movement": -75
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 126,
            "movement": -15
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 132,
            "movement": 0
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 132,
            "movement": 12
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 134,
            "movement": 10
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 134,
            "movement": 2
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 137,
            "movement": 11
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 141,
            "movement": -6
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 144,
            "movement": -1
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 148,
            "movement": -39
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 150,
            "movement": 0
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 152,
            "movement": 2
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DZ",
            "name": "Algeria",
            "position": 164,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 168,
            "movement": -6
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 170,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 171,
            "movement": -22
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 177,
            "movement": 7
          },
          {
            "country": "FR",
            "name": "France",
            "position": 189,
            "movement": -15
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 192,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ES",
            "name": "Spain",
            "position": 11,
            "movement": 5
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 14,
            "movement": -7
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 24,
            "movement": 9
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 24,
            "movement": 14
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 28,
            "movement": 0
          },
          {
            "country": "FR",
            "name": "France",
            "position": 29,
            "movement": -1
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 41,
            "movement": -16
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 43,
            "movement": -3
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 45,
            "movement": -28
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 50,
            "movement": 0
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 57,
            "movement": 39
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 57,
            "movement": 34
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 65,
            "movement": -24
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 75,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 81,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 82,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 86,
            "movement": -18
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 95,
            "movement": -16
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 96,
            "movement": -46
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 99,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 99,
            "movement": null,
            "status": "new"
          },
          {
            "country": "EG",
            "name": "Egypt",
            "position": 100,
            "movement": -81
          }
        ]
      },
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BE",
            "name": "Belgium",
            "position": 23,
            "movement": 9
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 28,
            "movement": 3
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 32,
            "movement": -1
          },
          {
            "country": "FR",
            "name": "France",
            "position": 66,
            "movement": 18
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 74,
            "movement": 7
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 74,
            "movement": 13
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 84,
            "movement": 12
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 89,
            "movement": 11
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 93,
            "movement": 11
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 101,
            "movement": 16
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 107,
            "movement": 19
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 130,
            "movement": 6
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 142,
            "movement": 37
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 175,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PA",
            "name": "Panama",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 194,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 79,
            "movement": -29
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 83,
            "movement": 5
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 102,
            "movement": -1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 102,
            "movement": 10
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 109,
            "movement": 4
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 118,
            "movement": -2
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 120,
            "movement": 32
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 120,
            "movement": -16
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 146,
            "movement": -18
          },
          {
            "country": "RU",
            "name": "Russia",
            "position": 147,
            "movement": -10
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 153,
            "movement": 14
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 155,
            "movement": 4
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 158,
            "movement": 0
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 196,
            "movement": -30
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PL",
            "name": "Poland",
            "position": 6,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 16,
            "movement": 5
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 30,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 36,
            "movement": -20
          },
          {
            "country": "FR",
            "name": "France",
            "position": 37,
            "movement": 10
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 39,
            "movement": -13
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 41,
            "movement": -7
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 45,
            "movement": -6
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 80,
            "movement": -16
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 82,
            "movement": -7
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 99,
            "movement": -67
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 118,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 173,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Apple Music Live",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 11,
            "movement": 3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 22,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 28,
            "movement": 71
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 30,
            "movement": -20
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 30,
            "movement": -14
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 31,
            "movement": 22
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 36,
            "movement": 160
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 37,
            "movement": -12
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 50,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 61,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 64,
            "movement": 79
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 64,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 68,
            "movement": 15
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 71,
            "movement": -5
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 74,
            "movement": 41
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 78,
            "movement": null,
            "status": "new"
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 81,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 87,
            "movement": 54
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 87,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 88,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 92,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 94,
            "movement": null,
            "status": "new"
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 95,
            "movement": 75
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 117,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 133,
            "movement": 29
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 134,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 138,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 140,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 165,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KH",
            "name": "Cambodia",
            "position": 189,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 190,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Hello",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 1,
        "entries": [
          {
            "country": "BJ",
            "name": "Benin",
            "position": 1,
            "movement": 0
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 3,
            "movement": 1
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 3,
            "movement": 8
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 4,
            "movement": 1
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 5,
            "movement": 0
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 6,
            "movement": -2
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 7,
            "movement": -1
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 17,
            "movement": -3
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 30,
            "movement": -4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 50,
            "movement": -3
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 66,
            "movement": -39
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 101,
            "movement": -46
          },
          {
            "country": "FR",
            "name": "France",
            "position": 109,
            "movement": -10
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 123,
            "movement": 47
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 193,
            "movement": 0
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 194,
            "movement": 0
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 2,
            "movement": 0
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 6,
            "movement": -1
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 8,
            "movement": -1
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 11,
            "movement": 0
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 16,
            "movement": 1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 28,
            "movement": 3
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 66,
            "movement": -3
          },
          {
            "country": "FR",
            "name": "France",
            "position": 90,
            "movement": 2
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 126,
            "movement": 5
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 144,
            "movement": -14
          },
          {
            "country": "ZM",
            "name": "Zambia",
            "position": 144,
            "movement": 9
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 147,
            "movement": 2
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 154,
            "movement": 5
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 175,
            "movement": 14
          }
        ]
      },
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 11,
            "movement": -3
          },
          {
            "country": "FR",
            "name": "France",
            "position": 138,
            "movement": 38
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Love, Damini",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 12,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 32,
            "movement": -11
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 49,
            "movement": 59
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 60,
            "movement": -7
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 85,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 86,
            "movement": -6
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 97,
            "movement": -17
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 116,
            "movement": 23
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 121,
            "movement": -37
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 127,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 127,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 136,
            "movement": 15
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 137,
            "movement": -69
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 153,
            "movement": -87
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 166,
            "movement": 31
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 172,
            "movement": -5
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 178,
            "movement": -6
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 187,
            "movement": 8
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 197,
            "movement": -88
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 54,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "African Giant",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 51,
            "movement": -3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 72,
            "movement": -13
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 77,
            "movement": 5
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 85,
            "movement": 55
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 85,
            "movement": 66
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 89,
            "movement": -23
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 94,
            "movement": 31
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 131,
            "movement": -84
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 131,
            "movement": 52
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 154,
            "movement": -37
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 170,
            "movement": -4
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 195,
            "movement": 0
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 197,
            "movement": -39
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 197,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NA",
            "name": "Namibia",
            "position": 50,
            "movement": 3
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 58,
            "movement": 1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 63,
            "movement": 0
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 69,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 141,
            "movement": 3
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Ye",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 60,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 72,
            "movement": 24
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 88,
            "movement": -5
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 112,
            "movement": -9
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 135,
            "movement": 5
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 143,
            "movement": -30
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 145,
            "movement": 8
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 175,
            "movement": 3
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 181,
            "movement": -32
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 182,
            "movement": -48
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 183,
            "movement": 16
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 200,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "DM",
            "name": "Dominica",
            "position": 8,
            "movement": 0
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 54,
            "movement": 3
          }
        ]
      },
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 133,
            "movement": 7
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 80,
            "movement": null,
            "status": "re"
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 142,
            "movement": 11
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 16,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Twice As Tall",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 21,
            "movement": -2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 29,
            "movement": 43
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 43,
            "movement": 9
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 46,
            "movement": -7
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 61,
            "movement": -35
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 74,
            "movement": -5
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 76,
            "movement": 45
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 95,
            "movement": -1
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 131,
            "movement": -50
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 158,
            "movement": 29
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 164,
            "movement": -7
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 192,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 19,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 26,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 156,
            "movement": -1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 192,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "23",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 22,
            "movement": 0
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 72,
            "movement": -25
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 73,
            "movement": -3
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 75,
            "movement": -4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 81,
            "movement": 3
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 93,
            "movement": -4
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 102,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 124,
            "movement": -27
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 130,
            "movement": -6
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 198,
            "movement": -24
          }
        ]
      },
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 35,
            "movement": -2
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 69,
            "movement": -1
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "On the Low",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 44,
            "movement": -2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 58,
            "movement": 13
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 104,
            "movement": 3
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 138,
            "movement": 49
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 152,
            "movement": -2
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 158,
            "movement": -10
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 196,
            "movement": -1
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 69,
            "movement": null,
            "status": "re"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 74,
            "movement": null,
            "status": "re"
          }
        ]
      },
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 171,
            "movement": -40
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "DM",
            "name": "Dominica",
            "position": 9,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "20 10 20",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 23,
            "movement": 1
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 30,
            "movement": 4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 42,
            "movement": -1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 49,
            "movement": -5
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 49,
            "movement": -11
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 60,
            "movement": 11
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 78,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 81,
            "movement": 18
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 100,
            "movement": -3
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 142,
            "movement": -22
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 194,
            "movement": -16
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Ginger",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 16,
            "movement": 1
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 20,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 27,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 35,
            "movement": -4
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 46,
            "movement": 52
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 53,
            "movement": -11
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 59,
            "movement": 75
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 66,
            "movement": 17
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 114,
            "movement": 32
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 167,
            "movement": 8
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 170,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "I Told Them...",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 25,
            "movement": 2
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 31,
            "movement": -4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 49,
            "movement": 4
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 83,
            "movement": 3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 103,
            "movement": 94
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 108,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 139,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 174,
            "movement": -24
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 195,
            "movement": -81
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 198,
            "movement": -84
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Last Last",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 16,
            "movement": 0
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 21,
            "movement": 2
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 27,
            "movement": 2
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 31,
            "movement": -1
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 33,
            "movement": 2
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 18,
            "movement": 20
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 19,
            "movement": 19
          }
        ]
      },
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 129,
            "movement": 15
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 96,
            "movement": null,
            "status": "re"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Way Too Big",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 36,
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 61,
            "movement": -33
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 83,
            "movement": 16
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 103,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 115,
            "movement": -7
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 117,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 127,
            "movement": 3
          }
        ]
      },
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 138,
            "movement": 29
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Bigger",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 38,
            "movement": 2
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 67,
            "movement": -6
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 82,
            "movement": 3
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 113,
            "movement": 41
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 122,
            "movement": 24
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 124,
            "movement": 18
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 168,
            "movement": -19
          }
        ]
      },
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 152,
            "movement": 2
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "wgft",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LR",
            "name": "Liberia",
            "position": 50,
            "movement": 26
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 61,
            "movement": 13
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 104,
            "movement": -10
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 147,
            "movement": -30
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 189,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 199,
            "movement": -15
          }
        ]
      },
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 190,
            "movement": -2
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "No Sign Of Weakness",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 36,
            "movement": -1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 81,
            "movement": -47
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 98,
            "movement": 10
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 107,
            "movement": 7
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 110,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 185,
            "movement": -46
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 190,
            "movement": -34
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Sponono",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 47,
            "movement": -1
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 82,
            "movement": -7
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 101,
            "movement": 2
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 158,
            "movement": 23
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 190,
            "movement": -5
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Real Life",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 193,
            "movement": -35
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 174,
            "movement": 8
          }
        ]
      },
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 56,
            "movement": null,
            "status": "re"
          }
        ]
      },
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 128,
            "movement": 11
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Gbona",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 89,
            "movement": -13
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 127,
            "movement": 3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 156,
            "movement": 17
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 188,
            "movement": -36
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Outside",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 34,
            "movement": 65
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 82,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 106,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 184,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "For My Hand",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 39,
            "movement": 11
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 41,
            "movement": 2
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 70,
            "movement": 3
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Don't Let Me Drown",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 121,
            "movement": -1
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 144,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BT",
            "name": "Bhutan",
            "position": 170,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Location",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 137,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 153,
            "movement": 6
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 157,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Tested, Approved & Trusted",
    "platforms": [
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 77,
            "movement": null,
            "status": "re"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 91,
            "movement": null,
            "status": "re"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "It's Plenty",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 25,
            "movement": 2
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 32,
            "movement": 2
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Korin",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 42,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 58,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "4 Kampé II",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 167,
            "movement": null,
            "status": "new"
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GW",
            "name": "Guinea-Bissau",
            "position": 72,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "WE PRAY",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 99,
            "movement": -48
          },
          {
            "country": "MY",
            "name": "Malaysia",
            "position": 152,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Common Person",
    "platforms": [
      {
        "platform": "YouTube",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 54,
            "movement": null,
            "status": "re"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Born Winner",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 25,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "TaTaTa",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 19,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Alone",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 137,
            "movement": 36
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Kilometre",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 67,
            "movement": 1
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Aza mi",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 96,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Dem Dey",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 191,
            "movement": 3
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Talibans II",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 156,
            "movement": 19
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Baddest",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 59,
            "movement": 3
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "My Oasis",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "FM",
            "name": "Micronesia",
            "position": 177,
            "movement": -72
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "L.I.F.E - Leaving an Impact for Eternity",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 142,
            "movement": 3
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "On a Spaceship",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 172,
            "movement": 10
          }
        ]
      }
    ],
    "kind": "album"
  }
];

/** Totals, derived so they can never disagree with the data above. */
export const livePlacementCount = liveCharts.reduce(
  (n, r) => n + r.platforms.reduce((m, p) => m + p.entries.length, 0),
  0
);
export const liveNumberOnes = liveCharts.reduce(
  (n, r) => n + r.platforms.reduce((m, p) => m + p.numberOnes, 0),
  0
);
export const liveCountryCount = new Set(
  liveCharts.flatMap((r) => r.platforms.flatMap((p) => p.entries.map((e) => e.country)))
).size;

/** Placements per platform, biggest first — powers the summary row. */
export const livePlatformTotals: { platform: string; placements: number; numberOnes: number }[] =
  livePlatforms
    .map((platform) => {
      const blocks = liveCharts.flatMap((r) => r.platforms.filter((p) => p.platform === platform));
      return {
        platform,
        placements: blocks.reduce((n, p) => n + p.entries.length, 0),
        numberOnes: blocks.reduce((n, p) => n + p.numberOnes, 0),
      };
    })
    .sort((a, b) => b.placements - a.placements);
