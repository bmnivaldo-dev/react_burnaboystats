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
export const liveChartsUpdated = "2026-12-29";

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
            "country": "CH",
            "name": "Switzerland",
            "position": 21,
            "movement": 0
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 23,
            "movement": 5
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 28,
            "movement": 27
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 32,
            "movement": 26
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 32,
            "movement": 12
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 33,
            "movement": 12
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 37,
            "movement": -1
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 43,
            "movement": 0
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 47,
            "movement": 0
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 48,
            "movement": 0
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 52,
            "movement": 2
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 55,
            "movement": -13
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 56,
            "movement": 0
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 73,
            "movement": 35
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 74,
            "movement": 21
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 78,
            "movement": 18
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 79,
            "movement": 29
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 79,
            "movement": 1
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 80,
            "movement": -22
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 95,
            "movement": 5
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 95,
            "movement": -31
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 100,
            "movement": 8
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 101,
            "movement": 6
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 101,
            "movement": 93
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 116,
            "movement": 12
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 134,
            "movement": -13
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 139,
            "movement": 4
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 150,
            "movement": 0
          },
          {
            "country": "YE",
            "name": "Yemen",
            "position": 151,
            "movement": -48
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 153,
            "movement": 3
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 153,
            "movement": 0
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 158,
            "movement": 0
          },
          {
            "country": "FR",
            "name": "France",
            "position": 176,
            "movement": -10
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 183,
            "movement": -34
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 187,
            "movement": -8
          },
          {
            "country": "MM",
            "name": "Myanmar",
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
            "position": 6,
            "movement": -1
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 8,
            "movement": 24
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 12,
            "movement": -2
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 19,
            "movement": 12
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 20,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 20,
            "movement": 10
          },
          {
            "country": "FR",
            "name": "France",
            "position": 20,
            "movement": -1
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 20,
            "movement": 10
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 26,
            "movement": 1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 28,
            "movement": -7
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 30,
            "movement": 11
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 30,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 38,
            "movement": -16
          },
          {
            "country": "CR",
            "name": "Costa Rica",
            "position": 52,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 52,
            "movement": 1
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 53,
            "movement": -16
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 55,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 56,
            "movement": 15
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 64,
            "movement": -14
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 69,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 80,
            "movement": 1
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 86,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 89,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 90,
            "movement": -16
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 95,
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
            "country": "CH",
            "name": "Switzerland",
            "position": 10,
            "movement": 4
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 13,
            "movement": 4
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 14,
            "movement": 7
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 20,
            "movement": 2
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 22,
            "movement": 12
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 24,
            "movement": 13
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 26,
            "movement": 17
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 36,
            "movement": 15
          },
          {
            "country": "FR",
            "name": "France",
            "position": 59,
            "movement": -4
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 76,
            "movement": 21
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 77,
            "movement": 0
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 83,
            "movement": 10
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 94,
            "movement": -9
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 94,
            "movement": -1
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 98,
            "movement": 9
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 107,
            "movement": 18
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 124,
            "movement": 30
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 127,
            "movement": 19
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 157,
            "movement": 19
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 199,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AU",
            "name": "Australia",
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
            "country": "BE",
            "name": "Belgium",
            "position": 5,
            "movement": 6
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 8,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 15,
            "movement": -6
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 22,
            "movement": 4
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 26,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 29,
            "movement": 0
          },
          {
            "country": "PA",
            "name": "Panama",
            "position": 42,
            "movement": -18
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 46,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FR",
            "name": "France",
            "position": 51,
            "movement": -37
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 56,
            "movement": -42
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 61,
            "movement": -23
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 68,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 80,
            "movement": 33
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 162,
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
            "country": "BG",
            "name": "Bulgaria",
            "position": 113,
            "movement": 14
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 115,
            "movement": 2
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 136,
            "movement": -1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 158,
            "movement": 13
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 170,
            "movement": 13
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 171,
            "movement": 11
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 172,
            "movement": -7
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 189,
            "movement": -20
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 195,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 196,
            "movement": -3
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
            "country": "AI",
            "name": "Anguilla",
            "position": 15,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 53,
            "movement": 5
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 55,
            "movement": -25
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 65,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 66,
            "movement": 29
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 75,
            "movement": -15
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 77,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 81,
            "movement": -30
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 82,
            "movement": -11
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 88,
            "movement": -5
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 93,
            "movement": -1
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 97,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 111,
            "movement": -27
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 114,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 116,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 119,
            "movement": -62
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 132,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 150,
            "movement": -40
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 161,
            "movement": 24
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 169,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 171,
            "movement": -46
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 182,
            "movement": -74
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 184,
            "movement": -118
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 188,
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
    "title": "African Giant",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "UG",
            "name": "Uganda",
            "position": 39,
            "movement": -3
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 43,
            "movement": 6
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 71,
            "movement": 11
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 75,
            "movement": 6
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 98,
            "movement": -31
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 109,
            "movement": 13
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 117,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 123,
            "movement": 25
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 128,
            "movement": -15
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 128,
            "movement": -9
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 163,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 165,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 167,
            "movement": -58
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 173,
            "movement": -31
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 179,
            "movement": -64
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 180,
            "movement": -63
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 182,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 196,
            "movement": -19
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
            "position": 59,
            "movement": -3
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 60,
            "movement": 2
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
            "position": 61,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 196,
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
            "country": "ML",
            "name": "Mali",
            "position": 6,
            "movement": 0
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 9,
            "movement": 1
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 17,
            "movement": 1
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 22,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 45,
            "movement": -3
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 46,
            "movement": 12
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 53,
            "movement": 25
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 65,
            "movement": 0
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 91,
            "movement": -12
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 120,
            "movement": 77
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
            "position": 23,
            "movement": -5
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 85,
            "movement": -10
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 87,
            "movement": -11
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 91,
            "movement": -2
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 193,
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
            "position": 26,
            "movement": 3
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
            "position": 86,
            "movement": -78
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
            "country": "NG",
            "name": "Nigeria",
            "position": 71,
            "movement": -3
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 76,
            "movement": -6
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 88,
            "movement": -10
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 97,
            "movement": 14
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 108,
            "movement": 1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 130,
            "movement": -37
          },
          {
            "country": "BZ",
            "name": "Belize",
            "position": 148,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 153,
            "movement": 6
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 154,
            "movement": -33
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 172,
            "movement": -21
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 180,
            "movement": -12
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
            "position": 5,
            "movement": 0
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 67,
            "movement": -3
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
            "position": 125,
            "movement": -9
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
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 46,
            "movement": 3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 63,
            "movement": 8
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 83,
            "movement": -46
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 110,
            "movement": -38
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 132,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 136,
            "movement": -25
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 137,
            "movement": -3
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 146,
            "movement": -59
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 168,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 177,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 192,
            "movement": -21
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
            "position": 52,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 159,
            "movement": 1
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 34,
            "movement": -4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 52,
            "movement": -10
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 86,
            "movement": -4
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 115,
            "movement": 9
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 127,
            "movement": 7
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 138,
            "movement": 1
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 153,
            "movement": -34
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 155,
            "movement": 15
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 166,
            "movement": -17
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
            "position": 153,
            "movement": 13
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
            "position": 7,
            "movement": -1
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
            "position": 65,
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
            "position": 33,
            "movement": -1
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 86,
            "movement": -9
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 92,
            "movement": -15
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 93,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 121,
            "movement": -82
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 130,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 137,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 143,
            "movement": -53
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 148,
            "movement": 42
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 153,
            "movement": -86
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 159,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 170,
            "movement": -85
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 171,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 177,
            "movement": -103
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 74,
            "movement": -53
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 87,
            "movement": -11
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 89,
            "movement": -10
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 141,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 154,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 161,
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
            "position": 17,
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 28,
            "movement": -1
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 33,
            "movement": 0
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 33,
            "movement": -4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 92,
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
            "position": 160,
            "movement": -4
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
    "title": "Ginger",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 21,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 34,
            "movement": 1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 35,
            "movement": 2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 63,
            "movement": -9
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 80,
            "movement": 9
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 82,
            "movement": -38
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 91,
            "movement": -18
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 130,
            "movement": 5
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 141,
            "movement": -21
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 143,
            "movement": 32
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 157,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 162,
            "movement": 22
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 185,
            "movement": 7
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
            "position": 28,
            "movement": 1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 31,
            "movement": 12
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 47,
            "movement": 10
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 103,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 111,
            "movement": -65
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 146,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 146,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 151,
            "movement": 43
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 164,
            "movement": 3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 171,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 172,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 188,
            "movement": -5
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Korin",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 1,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 1,
            "movement": 0
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 6,
            "movement": -2
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 13,
            "movement": -7
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 16,
            "movement": 6
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 33,
            "movement": 4
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 66,
            "movement": 29
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 70,
            "movement": -4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 129,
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
            "position": 3,
            "movement": 0
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 117,
            "movement": -26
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
            "position": 21,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 32,
            "movement": -5
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 33,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 47,
            "movement": -2
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 53,
            "movement": -23
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 70,
            "movement": -17
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 86,
            "movement": 7
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 99,
            "movement": -6
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 145,
            "movement": -42
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 157,
            "movement": 11
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 164,
            "movement": 13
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
            "position": 31,
            "movement": 2
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 61,
            "movement": 12
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 74,
            "movement": -8
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 78,
            "movement": 10
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 104,
            "movement": -2
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 109,
            "movement": 79
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 124,
            "movement": -5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 131,
            "movement": 45
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 179,
            "movement": -18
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
            "position": 36,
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
            "position": 119,
            "movement": -3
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
            "position": 43,
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 93,
            "movement": -33
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 95,
            "movement": 2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 103,
            "movement": 16
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 104,
            "movement": -1
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 112,
            "movement": 60
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 116,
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
            "position": 166,
            "movement": -8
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
            "position": 87,
            "movement": null,
            "status": "new"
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
            "position": 72,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 87,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 98,
            "movement": -17
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 120,
            "movement": -2
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 174,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 186,
            "movement": -44
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 189,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 200,
            "movement": null,
            "status": "new"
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
            "country": "SZ",
            "name": "Swaziland",
            "position": 65,
            "movement": 30
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 78,
            "movement": -7
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 85,
            "movement": -11
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 101,
            "movement": 30
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 110,
            "movement": 13
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 184,
            "movement": -18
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
            "country": "NG",
            "name": "Nigeria",
            "position": 12,
            "movement": -1
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 40,
            "movement": -5
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 58,
            "movement": 15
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
            "position": 42,
            "movement": -12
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
            "position": 54,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 99,
            "movement": -29
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 106,
            "movement": 8
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 117,
            "movement": -1
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 140,
            "movement": 0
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
            "country": "NG",
            "name": "Nigeria",
            "position": 27,
            "movement": -5
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 88,
            "movement": -7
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
            "position": 37,
            "movement": 7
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
            "position": 44,
            "movement": -3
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
            "position": 51,
            "movement": -9
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 139,
            "movement": 7
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 145,
            "movement": 3
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 154,
            "movement": null,
            "status": "new"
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
            "country": "NE",
            "name": "Niger",
            "position": 32,
            "movement": 0
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 65,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 86,
            "movement": 7
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 172,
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
            "country": "BT",
            "name": "Bhutan",
            "position": 118,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 167,
            "movement": -9
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 170,
            "movement": -10
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 196,
            "movement": -31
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
            "position": 34,
            "movement": 6
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 66,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 90,
            "movement": 3
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 189,
            "movement": -67
          }
        ]
      }
    ],
    "kind": "album"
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
            "country": "SB",
            "name": "Solomon Islands",
            "position": 196,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 83,
            "movement": 1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 200,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Wetin Man Go Do",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 19,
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
    "title": "Play Play",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 108,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 161,
            "movement": null,
            "status": "new"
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
            "country": "SE",
            "name": "Sweden",
            "position": 150,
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
            "country": "HR",
            "name": "Croatia",
            "position": 145,
            "movement": -3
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
      }
    ],
    "kind": "song"
  },
  {
    "title": "City Boys",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 109,
            "movement": null,
            "status": "new"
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
            "country": "AI",
            "name": "Anguilla",
            "position": 42,
            "movement": 0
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
            "position": 124,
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
            "position": 62,
            "movement": 2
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
    "title": "Alone",
    "platforms": [
      {
        "platform": "Spotify",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 199,
            "movement": null,
            "status": "new"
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
            "position": 104,
            "movement": 72
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Empty Chairs",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "PG",
            "name": "Papua New Guinea",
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
    "title": "Talibans II",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 165,
            "movement": 1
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
            "position": 72,
            "movement": -3
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Donne-moi l'accord",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NE",
            "name": "Niger",
            "position": 200,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Best of Burn Series, Vol. 1",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 121,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album"
  },
  {
    "title": "Apple Music Live: Burna Boy",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 136,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 197,
            "movement": -5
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
