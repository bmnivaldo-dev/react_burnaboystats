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
export const liveChartsUpdated = "2026-12-30";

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
            "position": 13,
            "movement": 8
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 23,
            "movement": 5
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 25,
            "movement": 12
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 26,
            "movement": 2
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 28,
            "movement": 19
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 30,
            "movement": 18
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 30,
            "movement": 2
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 30,
            "movement": 2
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 31,
            "movement": 12
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 38,
            "movement": -5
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
            "country": "MR",
            "name": "Mauritania",
            "position": 58,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 60,
            "movement": -4
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 73,
            "movement": 5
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
            "country": "ES",
            "name": "Spain",
            "position": 78,
            "movement": 1
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 79,
            "movement": 29
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 80,
            "movement": -22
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
            "country": "FI",
            "name": "Finland",
            "position": 114,
            "movement": 36
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 124,
            "movement": 10
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 130,
            "movement": -14
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 132,
            "movement": 21
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 140,
            "movement": -39
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 150,
            "movement": 8
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 158,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 158,
            "movement": -19
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 159,
            "movement": -64
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 160,
            "movement": -7
          },
          {
            "country": "FR",
            "name": "France",
            "position": 174,
            "movement": 2
          },
          {
            "country": "LB",
            "name": "Lebanon",
            "position": 174,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MM",
            "name": "Myanmar",
            "position": 182,
            "movement": 10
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
            "position": 5,
            "movement": 1
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 9,
            "movement": 3
          },
          {
            "country": "FR",
            "name": "France",
            "position": 15,
            "movement": 5
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 16,
            "movement": 14
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 17,
            "movement": 3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 18,
            "movement": 8
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 18,
            "movement": 38
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 19,
            "movement": -11
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 22,
            "movement": -3
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 22,
            "movement": 16
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 26,
            "movement": 38
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 27,
            "movement": 62
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 27,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 28,
            "movement": -8
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 30,
            "movement": 56
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 33,
            "movement": 47
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 35,
            "movement": 18
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 41,
            "movement": -13
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 47,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 52,
            "movement": 38
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 58,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 60,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 67,
            "movement": -12
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 68,
            "movement": -16
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 72,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 74,
            "movement": null,
            "status": "new"
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 80,
            "movement": -11
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 100,
            "movement": -70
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
            "position": 3,
            "movement": 1
          },
          {
            "country": "LV",
            "name": "Latvia",
            "position": 20,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 23,
            "movement": -16
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 27,
            "movement": -6
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 31,
            "movement": -6
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 39,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 52,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 52,
            "movement": -41
          },
          {
            "country": "NZ",
            "name": "New Zealand",
            "position": 64,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 68,
            "movement": 40
          },
          {
            "country": "PA",
            "name": "Panama",
            "position": 74,
            "movement": -32
          },
          {
            "country": "AM",
            "name": "Armenia",
            "position": 77,
            "movement": -19
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 122,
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
            "position": 108,
            "movement": 5
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 115,
            "movement": 55
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 120,
            "movement": -5
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 137,
            "movement": -1
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 152,
            "movement": 6
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 159,
            "movement": 12
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 183,
            "movement": 12
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 186,
            "movement": -14
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 190,
            "movement": 6
          },
          {
            "country": "RO",
            "name": "Romania",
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
    "title": "Love, Damini",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 5,
            "movement": 10
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 49,
            "movement": 26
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
            "country": "GH",
            "name": "Ghana",
            "position": 63,
            "movement": 19
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 81,
            "movement": -30
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 83,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 84,
            "movement": -18
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 88,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 88,
            "movement": 0
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 90,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 96,
            "movement": 23
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 114,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 117,
            "movement": -24
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 132,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 137,
            "movement": -60
          },
          {
            "country": "SR",
            "name": "Suriname",
            "position": 140,
            "movement": -24
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 142,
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
            "country": "NA",
            "name": "Namibia",
            "position": 153,
            "movement": 29
          },
          {
            "country": "CG",
            "name": "Republic of the Congo",
            "position": 159,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 161,
            "movement": 24
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 162,
            "movement": 9
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 178,
            "movement": -113
          },
          {
            "country": "GD",
            "name": "Grenada",
            "position": 184,
            "movement": -118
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
    "title": "Hello",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 9,
            "movement": 1
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 9,
            "movement": -3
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
            "country": "MR",
            "name": "Mauritania",
            "position": 32,
            "movement": 21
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
            "country": "SN",
            "name": "Senegal",
            "position": 64,
            "movement": 1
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
            "position": 164,
            "movement": -44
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
            "position": 27,
            "movement": -4
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 83,
            "movement": 4
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 89,
            "movement": 2
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 92,
            "movement": -7
          },
          {
            "country": "MA",
            "name": "Morocco",
            "position": 200,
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
            "country": "PT",
            "name": "Portugal",
            "position": 82,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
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
            "position": 34,
            "movement": 5
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 43,
            "movement": 6
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 81,
            "movement": -6
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 92,
            "movement": -21
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 98,
            "movement": -31
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 110,
            "movement": 18
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 128,
            "movement": -15
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 176,
            "movement": -3
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 179,
            "movement": -64
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 186,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 189,
            "movement": -22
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
            "position": 54,
            "movement": 5
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 60,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 60,
            "movement": 1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 63,
            "movement": -2
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 182,
            "movement": 14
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
            "position": 71,
            "movement": -3
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 79,
            "movement": -3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 88,
            "movement": -10
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 108,
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 130,
            "movement": -37
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 153,
            "movement": 0
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 153,
            "movement": -56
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 172,
            "movement": -21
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
            "position": 71,
            "movement": -4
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
    "title": "Last Last",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 52,
            "movement": 22
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 72,
            "movement": 15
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
            "position": 183,
            "movement": -22
          },
          {
            "country": "BW",
            "name": "Botswana",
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
            "country": "GM",
            "name": "Gambia",
            "position": 17,
            "movement": 0
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 27,
            "movement": 1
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
            "position": 38,
            "movement": -5
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 71,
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
            "country": "UG",
            "name": "Uganda",
            "position": 33,
            "movement": 30
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 40,
            "movement": 6
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 99,
            "movement": -16
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 119,
            "movement": 73
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 119,
            "movement": -9
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 132,
            "movement": 0
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 133,
            "movement": 44
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 136,
            "movement": -25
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
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 160,
            "movement": -1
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
            "position": 37,
            "movement": -3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 50,
            "movement": 2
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
            "country": "MW",
            "name": "Malawi",
            "position": 117,
            "movement": 38
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 117,
            "movement": 10
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 138,
            "movement": 1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 167,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 179,
            "movement": -13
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
            "position": 6,
            "movement": 1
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
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 77,
            "movement": -14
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
            "country": "ML",
            "name": "Mali",
            "position": 128,
            "movement": 34
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 129,
            "movement": 1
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
            "country": "TZ",
            "name": "Tanzania",
            "position": 194,
            "movement": -9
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
            "position": 27,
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
            "country": "LC",
            "name": "St. Lucia",
            "position": 22,
            "movement": 108
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 33,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 38,
            "movement": 139
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 74,
            "movement": 18
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 81,
            "movement": 72
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 86,
            "movement": -9
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 107,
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
            "country": "BJ",
            "name": "Benin",
            "position": 137,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 139,
            "movement": 20
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 150,
            "movement": -2
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 162,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 171,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "album"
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
            "country": "GH",
            "name": "Ghana",
            "position": 59,
            "movement": -12
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 103,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 103,
            "movement": -72
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 136,
            "movement": -25
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 146,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 154,
            "movement": 17
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 164,
            "movement": 3
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 165,
            "movement": -14
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 172,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 174,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 176,
            "movement": -30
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
    "title": "20 10 20",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 19,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 21,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 34,
            "movement": -2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 34,
            "movement": -1
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 45,
            "movement": 2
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
            "position": 81,
            "movement": 5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 91,
            "movement": 8
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 145,
            "movement": -42
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 153,
            "movement": 11
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 157,
            "movement": 11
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
            "position": 28,
            "movement": -12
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
            "position": 135,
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
            "position": 4,
            "movement": -1
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 166,
            "movement": -49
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
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 11,
            "movement": 187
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 61,
            "movement": 13
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 64,
            "movement": -3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 72,
            "movement": 6
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 98,
            "movement": 6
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
            "position": 164,
            "movement": -33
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
            "position": 120,
            "movement": -1
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 57,
            "movement": null,
            "status": "new"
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 71,
            "movement": 33
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 90,
            "movement": 13
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 93,
            "movement": -33
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 123,
            "movement": -7
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 132,
            "movement": -37
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 174,
            "movement": -62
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
            "country": "BS",
            "name": "The Bahamas",
            "position": 87,
            "movement": 11
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 120,
            "movement": -2
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 138,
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
            "country": "NA",
            "name": "Namibia",
            "position": 101,
            "movement": 30
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 103,
            "movement": -18
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 123,
            "movement": -13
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
    "title": "No Sign Of Weakness",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 9,
            "movement": null,
            "status": "new"
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 31,
            "movement": null,
            "status": "new"
          },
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
            "position": 96,
            "movement": -6
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 112,
            "movement": 77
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
            "position": 53,
            "movement": -11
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 32,
            "movement": 67
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 54,
            "movement": 0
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
            "position": 155,
            "movement": -38
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 168,
            "movement": -28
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
            "position": 46,
            "movement": -2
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
            "position": 59,
            "movement": 6
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 90,
            "movement": -4
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "KE",
            "name": "Kenya",
            "position": 38,
            "movement": null,
            "status": "new"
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
            "position": 72,
            "movement": -21
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 140,
            "movement": -1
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
    "title": "Location",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 102,
            "movement": 68
          },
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
            "position": 152,
            "movement": 15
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
            "country": "UG",
            "name": "Uganda",
            "position": 134,
            "movement": 66
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 153,
            "movement": 31
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 76,
            "movement": -4
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 94,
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
    "title": "Pree Me",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 33,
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
            "movement": 11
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
            "position": 68,
            "movement": 4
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
    "title": "Gwarn",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 44,
            "movement": null,
            "status": "new"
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
            "position": 160,
            "movement": 5
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Wetin Man Go Do",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 122,
            "movement": -107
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
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "HR",
            "name": "Croatia",
            "position": 181,
            "movement": -36
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Cloak & Dagger",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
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
    "title": "All Eyes On Me",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BW",
            "name": "Botswana",
            "position": 185,
            "movement": null,
            "status": "new"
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
    "title": "Redemption",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NE",
            "name": "Niger",
            "position": 76,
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 154,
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
            "position": 183,
            "movement": 14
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
