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
export const liveChartsUpdated = "2026-12-21";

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
            "country": "LU",
            "name": "Luxembourg",
            "position": 44,
            "movement": 5
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 53,
            "movement": 38
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 55,
            "movement": -9
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 69,
            "movement": -45
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 70,
            "movement": 0
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 80,
            "movement": 8
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 86,
            "movement": -3
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 86,
            "movement": 46
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 88,
            "movement": 0
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 101,
            "movement": 3
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 103,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 111,
            "movement": 6
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 114,
            "movement": 0
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 116,
            "movement": -83
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 117,
            "movement": -34
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 118,
            "movement": -33
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 120,
            "movement": -20
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 129,
            "movement": 0
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 131,
            "movement": 41
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 132,
            "movement": 0
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 142,
            "movement": -19
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 143,
            "movement": -20
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 155,
            "movement": 19
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 156,
            "movement": -23
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 156,
            "movement": -8
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 161,
            "movement": -130
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 165,
            "movement": 3
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 166,
            "movement": -9
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 170,
            "movement": -24
          },
          {
            "country": "FR",
            "name": "France",
            "position": 174,
            "movement": -19
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 178,
            "movement": -30
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 179,
            "movement": -51
          },
          {
            "country": "MK",
            "name": "North Macedonia",
            "position": 191,
            "movement": null,
            "status": "new"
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
            "position": 26,
            "movement": 6
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 35,
            "movement": 9
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 35,
            "movement": 0
          },
          {
            "country": "FR",
            "name": "France",
            "position": 47,
            "movement": 22
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 75,
            "movement": 6
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 80,
            "movement": 7
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 80,
            "movement": 18
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 97,
            "movement": -3
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 97,
            "movement": 31
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 98,
            "movement": 12
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 104,
            "movement": -14
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 104,
            "movement": 4
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 127,
            "movement": 14
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 151,
            "movement": 35
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 157,
            "movement": 27
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 175,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 179,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GB",
            "name": "United Kingdom",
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
            "country": "TR",
            "name": "Turkey",
            "position": 11,
            "movement": -1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 16,
            "movement": -2
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 16,
            "movement": -6
          },
          {
            "country": "FR",
            "name": "France",
            "position": 25,
            "movement": -3
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 31,
            "movement": 45
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 32,
            "movement": 3
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 35,
            "movement": -9
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 44,
            "movement": -10
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 44,
            "movement": 8
          },
          {
            "country": "CR",
            "name": "Costa Rica",
            "position": 51,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 57,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 63,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 68,
            "movement": -8
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 74,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 76,
            "movement": -16
          },
          {
            "country": "SV",
            "name": "El Salvador",
            "position": 78,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 85,
            "movement": -28
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 95,
            "movement": null,
            "status": "new"
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 96,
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
            "country": "UK",
            "name": "United Kingdom",
            "position": 97,
            "movement": -6
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 105,
            "movement": -17
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 106,
            "movement": -3
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 114,
            "movement": -7
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 118,
            "movement": -9
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 137,
            "movement": -1
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 142,
            "movement": 5
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 164,
            "movement": 22
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 167,
            "movement": -19
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 191,
            "movement": -32
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 198,
            "movement": -12
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PT",
            "name": "Portugal",
            "position": 16,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 39,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 40,
            "movement": -18
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 53,
            "movement": -36
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 73,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 78,
            "movement": -64
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 85,
            "movement": -28
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 86,
            "movement": -3
          },
          {
            "country": "FR",
            "name": "France",
            "position": 100,
            "movement": -70
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 105,
            "movement": -24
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
            "country": "SB",
            "name": "Solomon Islands",
            "position": 12,
            "movement": 16
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 25,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 42,
            "movement": 44
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 51,
            "movement": 76
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 60,
            "movement": 0
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 71,
            "movement": 15
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 77,
            "movement": 18
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 78,
            "movement": -3
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 82,
            "movement": -4
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 88,
            "movement": 11
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 90,
            "movement": -20
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 96,
            "movement": -63
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 98,
            "movement": -14
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 107,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 111,
            "movement": -64
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 119,
            "movement": -52
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 129,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 131,
            "movement": -27
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 131,
            "movement": -78
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 140,
            "movement": 47
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 144,
            "movement": 5
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 180,
            "movement": -64
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 192,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 198,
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
            "position": 55,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 13,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 13,
            "movement": 6
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 21,
            "movement": -2
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 25,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 26,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 29,
            "movement": -6
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 33,
            "movement": 66
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 38,
            "movement": -11
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 41,
            "movement": -2
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 45,
            "movement": 1
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 55,
            "movement": 14
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 58,
            "movement": 7
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 59,
            "movement": 18
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 62,
            "movement": null,
            "status": "new"
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 82,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 89,
            "movement": -51
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 89,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 108,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 122,
            "movement": -28
          },
          {
            "country": "BB",
            "name": "Barbados",
            "position": 134,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 144,
            "movement": -96
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 145,
            "movement": 51
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 170,
            "movement": -68
          },
          {
            "country": "YE",
            "name": "Yemen",
            "position": 179,
            "movement": -118
          },
          {
            "country": "TT",
            "name": "Trinidad and Tobago",
            "position": 198,
            "movement": -63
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 27,
            "movement": 38
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 51,
            "movement": 1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 84,
            "movement": -4
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 86,
            "movement": 37
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 89,
            "movement": -8
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 94,
            "movement": 33
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 102,
            "movement": -31
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 110,
            "movement": -11
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 123,
            "movement": -19
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 131,
            "movement": 33
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 133,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 147,
            "movement": -45
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 149,
            "movement": -17
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 153,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 186,
            "movement": -105
          },
          {
            "country": "MZ",
            "name": "Mozambique",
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
            "position": 49,
            "movement": 5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 61,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 62,
            "movement": 1
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 69,
            "movement": -1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 168,
            "movement": -5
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
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 3,
            "movement": 0
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 8,
            "movement": -1
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 8,
            "movement": -4
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 10,
            "movement": -5
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 11,
            "movement": -5
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 14,
            "movement": -4
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 23,
            "movement": -3
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 27,
            "movement": 0
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 41,
            "movement": 3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 143,
            "movement": -33
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 145,
            "movement": -49
          },
          {
            "country": "FR",
            "name": "France",
            "position": 149,
            "movement": -10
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
            "position": 4,
            "movement": -2
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 31,
            "movement": -1
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 34,
            "movement": -6
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 47,
            "movement": -6
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 76,
            "movement": -24
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 77,
            "movement": -17
          },
          {
            "country": "FR",
            "name": "France",
            "position": 184,
            "movement": -13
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
            "position": 29,
            "movement": 1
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
            "position": 47,
            "movement": -10
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 77,
            "movement": 5
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 78,
            "movement": -2
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 92,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 123,
            "movement": 27
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 132,
            "movement": -2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 132,
            "movement": -9
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 147,
            "movement": 20
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 165,
            "movement": -4
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 170,
            "movement": -2
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 189,
            "movement": -25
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
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "DM",
            "name": "Dominica",
            "position": 9,
            "movement": 0
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 156,
            "movement": null,
            "status": "new"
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
            "position": 195,
            "movement": -4
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Ye",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "LR",
            "name": "Liberia",
            "position": 70,
            "movement": 5
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 75,
            "movement": 1
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 105,
            "movement": -12
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 106,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 110,
            "movement": 74
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 111,
            "movement": -9
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 113,
            "movement": 7
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 136,
            "movement": -14
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 177,
            "movement": -9
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 182,
            "movement": -14
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 192,
            "movement": -98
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
            "position": 56,
            "movement": 0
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
            "position": 166,
            "movement": -10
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
            "movement": -2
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
        "numberOnes": 2,
        "entries": [
          {
            "country": "BJ",
            "name": "Benin",
            "position": 1,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 1,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 13,
            "movement": 8
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 22,
            "movement": -11
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 25,
            "movement": 6
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 53,
            "movement": 3
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 55,
            "movement": 11
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 114,
            "movement": 19
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 115,
            "movement": -3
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
            "movement": 2
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 58,
            "movement": 45
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 122,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 143,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 159,
            "movement": null,
            "status": "new"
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
            "position": 2,
            "movement": -1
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
            "position": 22,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 42,
            "movement": 22
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 44,
            "movement": 5
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 72,
            "movement": 6
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 79,
            "movement": 14
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 94,
            "movement": -41
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 99,
            "movement": 29
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 134,
            "movement": -84
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 137,
            "movement": 4
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 158,
            "movement": -50
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 162,
            "movement": 11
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
            "position": 20,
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
            "position": 158,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 19,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 32,
            "movement": -2
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 42,
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 47,
            "movement": 13
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 54,
            "movement": 24
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 76,
            "movement": 68
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 88,
            "movement": 5
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 121,
            "movement": -5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 134,
            "movement": -12
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 151,
            "movement": 14
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 175,
            "movement": 4
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 198,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 198,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 33,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 57,
            "movement": -3
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 76,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 82,
            "movement": -26
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 94,
            "movement": -1
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 105,
            "movement": -74
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 113,
            "movement": -16
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 125,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 127,
            "movement": 4
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 129,
            "movement": -51
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 135,
            "movement": -49
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 142,
            "movement": -10
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 148,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "20 10 20",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 30,
            "movement": 4
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 31,
            "movement": 2
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 34,
            "movement": 4
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 53,
            "movement": -11
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 53,
            "movement": -2
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 56,
            "movement": 17
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 73,
            "movement": -9
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 86,
            "movement": -43
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 112,
            "movement": 2
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 136,
            "movement": 5
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 145,
            "movement": -20
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 175,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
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
            "position": 40,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 75,
            "movement": 4
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 78,
            "movement": 28
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 81,
            "movement": -2
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 83,
            "movement": 5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 98,
            "movement": 6
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 104,
            "movement": 18
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 114,
            "movement": -6
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 123,
            "movement": -59
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 176,
            "movement": -11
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
            "position": 44,
            "movement": 9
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
            "position": 78,
            "movement": -5
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Last Last",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 29,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 32,
            "movement": 8
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 51,
            "movement": -5
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 135,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 173,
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
            "position": 16,
            "movement": 0
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 23,
            "movement": -1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 25,
            "movement": 1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 30,
            "movement": 0
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 35,
            "movement": -2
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
            "position": 169,
            "movement": -14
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
            "position": 49,
            "movement": 2
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 71,
            "movement": 28
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 87,
            "movement": 17
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 89,
            "movement": 8
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 104,
            "movement": -7
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 114,
            "movement": -9
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 118,
            "movement": -49
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 137,
            "movement": 7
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
            "position": 137,
            "movement": 36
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
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 68,
            "movement": 40
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 78,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 110,
            "movement": -12
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 132,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 136,
            "movement": 29
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 141,
            "movement": -79
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 155,
            "movement": -40
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 172,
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
            "country": "BG",
            "name": "Bulgaria",
            "position": 65,
            "movement": -51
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
            "position": 37,
            "movement": 3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 73,
            "movement": -63
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 84,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 117,
            "movement": -3
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 128,
            "movement": -54
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 134,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 40,
            "movement": -20
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Aza mi",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 3,
            "movement": -1
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 4,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 58,
            "movement": 17
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 141,
            "movement": -110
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
            "position": 4,
            "movement": -1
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
            "position": 25,
            "movement": 9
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
            "position": 57,
            "movement": -2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 80,
            "movement": -9
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 92,
            "movement": 21
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 123,
            "movement": 18
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 137,
            "movement": 15
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 161,
            "movement": -47
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Sponono",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MW",
            "name": "Malawi",
            "position": 72,
            "movement": -2
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 78,
            "movement": -6
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 78,
            "movement": -3
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 86,
            "movement": 4
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 125,
            "movement": 3
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 152,
            "movement": 24
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Akpan Akpari",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BJ",
            "name": "Benin",
            "position": 5,
            "movement": 1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 7,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 149,
            "movement": -1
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
            "position": 10,
            "movement": -6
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
            "position": 39,
            "movement": 7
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NE",
            "name": "Niger",
            "position": 88,
            "movement": 79
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 186,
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
            "country": "BF",
            "name": "Burkina Faso",
            "position": 23,
            "movement": 0
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 34,
            "movement": -2
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "For My Hand",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 26,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 39,
            "movement": 1
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 53,
            "movement": 11
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 73,
            "movement": -1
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
            "position": 65,
            "movement": 2
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 157,
            "movement": 2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 169,
            "movement": -14
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 193,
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
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 147,
            "movement": null,
            "status": "new"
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
            "position": 84,
            "movement": 44
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 85,
            "movement": -3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 166,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Common Person",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 40,
            "movement": -36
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
    "title": "Real Life",
    "platforms": [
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
            "position": 117,
            "movement": -5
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
            "position": 13,
            "movement": -8
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Deja Vu",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 61,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Be Honest",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 55,
            "movement": 24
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
            "position": 63,
            "movement": -37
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
            "position": 162,
            "movement": 9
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
            "position": 135,
            "movement": 60
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Toni-Ann Singh",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 63,
            "movement": -27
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
            "position": 138,
            "movement": 2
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
            "movement": 0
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
    "title": "Giza",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 168,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Laho II",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 169,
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
            "position": 192,
            "movement": -61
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
            "position": 61,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "City Boys",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 178,
            "movement": -148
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
            "position": 169,
            "movement": -5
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
            "position": 200,
            "movement": -11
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
