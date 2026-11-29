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
export const liveChartsUpdated = "2026-11-29";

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
            "country": "MV",
            "name": "Maldives",
            "position": 8,
            "movement": 96
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 18,
            "movement": 0
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 21,
            "movement": 10
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 24,
            "movement": 25
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 32,
            "movement": -12
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 38,
            "movement": 25
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 38,
            "movement": -18
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 42,
            "movement": -3
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 46,
            "movement": 0
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 57,
            "movement": -1
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 58,
            "movement": 0
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 60,
            "movement": 3
          },
          {
            "country": "FM",
            "name": "Micronesia",
            "position": 62,
            "movement": null,
            "status": "new"
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 63,
            "movement": 32
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 65,
            "movement": 11
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 72,
            "movement": -22
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 72,
            "movement": 7
          },
          {
            "country": "TM",
            "name": "Turkmenistan",
            "position": 73,
            "movement": 7
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 77,
            "movement": 4
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 77,
            "movement": -5
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 82,
            "movement": 12
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 86,
            "movement": -47
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 93,
            "movement": -20
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 97,
            "movement": 53
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 98,
            "movement": -18
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 104,
            "movement": 7
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 106,
            "movement": -23
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 107,
            "movement": 5
          },
          {
            "country": "FR",
            "name": "France",
            "position": 112,
            "movement": 15
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 113,
            "movement": 6
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 113,
            "movement": 16
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 114,
            "movement": -55
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 132,
            "movement": -26
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 141,
            "movement": -7
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 151,
            "movement": 6
          },
          {
            "country": "TJ",
            "name": "Tajikistan",
            "position": 157,
            "movement": -27
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 160,
            "movement": 32
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 175,
            "movement": -47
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
            "position": 12,
            "movement": -1
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 21,
            "movement": 0
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 21,
            "movement": -1
          },
          {
            "country": "FR",
            "name": "France",
            "position": 49,
            "movement": 1
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 50,
            "movement": -4
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 52,
            "movement": 26
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 53,
            "movement": 4
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 56,
            "movement": -7
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 71,
            "movement": -22
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 78,
            "movement": 1
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 79,
            "movement": -11
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 80,
            "movement": -1
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 84,
            "movement": 24
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 98,
            "movement": 12
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 104,
            "movement": 7
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 109,
            "movement": -14
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 124,
            "movement": 2
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 130,
            "movement": 9
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 144,
            "movement": 51
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 145,
            "movement": -5
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 155,
            "movement": -22
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 156,
            "movement": -5
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 181,
            "movement": -1
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 181,
            "movement": -18
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 184,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 200,
            "movement": -20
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
            "country": "NL",
            "name": "Netherlands",
            "position": 13,
            "movement": 3
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 13,
            "movement": 6
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 13,
            "movement": 4
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 14,
            "movement": 4
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 16,
            "movement": -5
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 18,
            "movement": 12
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 21,
            "movement": 21
          },
          {
            "country": "FR",
            "name": "France",
            "position": 21,
            "movement": 7
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 21,
            "movement": 14
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 22,
            "movement": 36
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 25,
            "movement": 3
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 33,
            "movement": 26
          },
          {
            "country": "PH",
            "name": "Philippines",
            "position": 38,
            "movement": -12
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 41,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 46,
            "movement": 39
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 51,
            "movement": 31
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 51,
            "movement": -1
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 52,
            "movement": 6
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 53,
            "movement": 2
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 55,
            "movement": -3
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 61,
            "movement": -14
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 66,
            "movement": -11
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 66,
            "movement": -7
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 67,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 97,
            "movement": -44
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
            "position": 20,
            "movement": 0
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 52,
            "movement": -3
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 54,
            "movement": 0
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 75,
            "movement": 10
          },
          {
            "country": "RU",
            "name": "Russia",
            "position": 77,
            "movement": 3
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 82,
            "movement": 4
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 86,
            "movement": -5
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 88,
            "movement": -6
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 101,
            "movement": 2
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 114,
            "movement": -3
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 124,
            "movement": -11
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 128,
            "movement": 8
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 132,
            "movement": -4
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 139,
            "movement": 1
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 140,
            "movement": -5
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 142,
            "movement": -4
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 147,
            "movement": -6
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 148,
            "movement": -9
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 150,
            "movement": 8
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 167,
            "movement": 10
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 168,
            "movement": -25
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 171,
            "movement": 4
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 197,
            "movement": -20
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SE",
            "name": "Sweden",
            "position": 6,
            "movement": 7
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 14,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 26,
            "movement": -5
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 30,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 30,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 37,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 40,
            "movement": -4
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 44,
            "movement": -38
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 46,
            "movement": -10
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 57,
            "movement": -3
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 57,
            "movement": -39
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 72,
            "movement": 39
          },
          {
            "country": "FR",
            "name": "France",
            "position": 77,
            "movement": -58
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 81,
            "movement": -31
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 129,
            "movement": -47
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 170,
            "movement": null,
            "status": "new"
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 186,
            "movement": -170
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
            "country": "NE",
            "name": "Niger",
            "position": 33,
            "movement": 79
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 46,
            "movement": -4
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 50,
            "movement": -36
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 61,
            "movement": 10
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 64,
            "movement": -29
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 72,
            "movement": 5
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 74,
            "movement": -27
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 76,
            "movement": 40
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 77,
            "movement": -30
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 84,
            "movement": -40
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 86,
            "movement": -50
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 99,
            "movement": -4
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 102,
            "movement": -20
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 112,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 118,
            "movement": -26
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 119,
            "movement": -27
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 134,
            "movement": 50
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 138,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 153,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 159,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 167,
            "movement": -42
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 168,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 178,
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
            "movement": -1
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
            "position": 30,
            "movement": 8
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 38,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 71,
            "movement": -1
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 72,
            "movement": 20
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 75,
            "movement": 8
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 83,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 84,
            "movement": -15
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 89,
            "movement": -56
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 90,
            "movement": -24
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 101,
            "movement": -12
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 118,
            "movement": 16
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 145,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 145,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 147,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 169,
            "movement": 7
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 169,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 174,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CI",
            "name": "Côte d'Ivoire",
            "position": 195,
            "movement": -3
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
            "position": 41,
            "movement": 2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 56,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 62,
            "movement": 0
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 65,
            "movement": 7
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 167,
            "movement": -1
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 14,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 41,
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 45,
            "movement": 16
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 68,
            "movement": -44
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 77,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 91,
            "movement": -8
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 105,
            "movement": 11
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 107,
            "movement": -66
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 117,
            "movement": 0
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 119,
            "movement": 0
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 124,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 129,
            "movement": 30
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 154,
            "movement": -50
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 155,
            "movement": -55
          },
          {
            "country": "NE",
            "name": "Niger",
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
            "country": "GM",
            "name": "Gambia",
            "position": 20,
            "movement": -1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 29,
            "movement": 0
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 153,
            "movement": 0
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
            "country": "SR",
            "name": "Suriname",
            "position": 31,
            "movement": 5
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 67,
            "movement": 0
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 84,
            "movement": 11
          },
          {
            "country": "PG",
            "name": "Papua New Guinea",
            "position": 123,
            "movement": -81
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 144,
            "movement": 13
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 150,
            "movement": -5
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 170,
            "movement": -36
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 174,
            "movement": 7
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 191,
            "movement": -108
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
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
            "position": 4,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 18,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 58,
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
            "position": 127,
            "movement": -5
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
    "title": "On the Low",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 14,
            "movement": 30
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 53,
            "movement": 7
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 56,
            "movement": 8
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 87,
            "movement": -19
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 100,
            "movement": 56
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 119,
            "movement": -1
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 157,
            "movement": -3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 160,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 180,
            "movement": -14
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 200,
            "movement": -53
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
            "position": 5,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 90,
            "movement": null,
            "status": "new"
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
            "country": "NG",
            "name": "Nigeria",
            "position": 27,
            "movement": 1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 33,
            "movement": 1
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 38,
            "movement": 4
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 52,
            "movement": -14
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 72,
            "movement": 11
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 75,
            "movement": -33
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 133,
            "movement": -102
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 148,
            "movement": -2
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 160,
            "movement": -41
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 160,
            "movement": 6
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 171,
            "movement": -22
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 184,
            "movement": 13
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 190,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 191,
            "movement": -39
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
            "country": "BF",
            "name": "Burkina Faso",
            "position": 20,
            "movement": -1
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 25,
            "movement": -1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 26,
            "movement": 0
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 35,
            "movement": 0
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 60,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 87,
            "movement": 1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 89,
            "movement": null,
            "status": "new"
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
            "position": 27,
            "movement": 4
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 94,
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
            "position": 146,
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
            "position": 96,
            "movement": null,
            "status": "re"
          }
        ]
      },
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 42,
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
            "position": 15,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 47,
            "movement": -2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 63,
            "movement": -7
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 67,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 79,
            "movement": -27
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 82,
            "movement": 11
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 89,
            "movement": 7
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 109,
            "movement": -4
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 136,
            "movement": 23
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
            "movement": -1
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
            "position": 89,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 9,
            "movement": 0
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
            "position": 26,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 32,
            "movement": -16
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 59,
            "movement": -5
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 62,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 84,
            "movement": 104
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 96,
            "movement": 47
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 117,
            "movement": 9
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 120,
            "movement": 7
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 121,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 164,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 22,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 27,
            "movement": 28
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 39,
            "movement": -22
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 43,
            "movement": 10
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 43,
            "movement": -3
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 60,
            "movement": 2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 112,
            "movement": 7
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 157,
            "movement": -13
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 157,
            "movement": -57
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
            "country": "BS",
            "name": "The Bahamas",
            "position": 84,
            "movement": 35
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 102,
            "movement": -1
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 103,
            "movement": 63
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 128,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 128,
            "movement": null,
            "status": "new"
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 169,
            "movement": 23
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 192,
            "movement": -88
          },
          {
            "country": "KY",
            "name": "Cayman Islands",
            "position": 195,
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
            "position": 190,
            "movement": -14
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
            "position": 31,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 51,
            "movement": -9
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 53,
            "movement": -39
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 72,
            "movement": 1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 118,
            "movement": 7
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 125,
            "movement": 26
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 131,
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
            "position": 165,
            "movement": -18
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
            "position": 62,
            "movement": 11
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 63,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 81,
            "movement": -27
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 92,
            "movement": -23
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 178,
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
            "position": 35,
            "movement": 1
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
            "position": 90,
            "movement": -24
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
            "country": "ZA",
            "name": "South Africa",
            "position": 74,
            "movement": -3
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 74,
            "movement": 24
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 85,
            "movement": -6
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 116,
            "movement": 19
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 160,
            "movement": -30
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 188,
            "movement": -17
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
            "position": 22,
            "movement": -16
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
            "position": 29,
            "movement": -1
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 73,
            "movement": 2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 83,
            "movement": -1
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 86,
            "movement": -21
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 106,
            "movement": 1
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 185,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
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
    "title": "For My Hand",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GH",
            "name": "Ghana",
            "position": 8,
            "movement": -4
          },
          {
            "country": "AI",
            "name": "Anguilla",
            "position": 33,
            "movement": 11
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 34,
            "movement": -1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 74,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 74,
            "movement": 0
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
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
    "title": "It's Plenty",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 17,
            "movement": 0
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 34,
            "movement": 0
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 78,
            "movement": 2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 83,
            "movement": 7
          }
        ]
      },
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 167,
            "movement": null,
            "status": "new"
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
            "position": 176,
            "movement": -17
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
            "position": 183,
            "movement": -2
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
            "position": 87,
            "movement": 3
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
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "EE",
            "name": "Estonia",
            "position": 5,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 102,
            "movement": -76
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
            "position": 170,
            "movement": -22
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
            "position": 132,
            "movement": -2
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
            "position": 103,
            "movement": 9
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 140,
            "movement": 2
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 161,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 189,
            "movement": -33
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
            "country": "SL",
            "name": "Sierra Leone",
            "position": 113,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 128,
            "movement": -4
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "HU",
            "name": "Hungary",
            "position": 48,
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
            "country": "UG",
            "name": "Uganda",
            "position": 141,
            "movement": 36
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 146,
            "movement": 41
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "AE",
            "name": "United Arab Emirates",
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
    "title": "WE PRAY",
    "platforms": [
      {
        "platform": "Shazam",
        "numberOnes": 0,
        "entries": [
          {
            "country": "ES",
            "name": "Spain",
            "position": 178,
            "movement": 10
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 182,
            "movement": -20
          }
        ]
      },
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 34,
            "movement": -5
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
            "position": 71,
            "movement": 4
          },
          {
            "country": "SB",
            "name": "Solomon Islands",
            "position": 139,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 193,
            "movement": null,
            "status": "new"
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
    "title": "4 Kampé II",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "GM",
            "name": "Gambia",
            "position": 152,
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
            "position": 67,
            "movement": 0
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
            "country": "SZ",
            "name": "Swaziland",
            "position": 176,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 188,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Dangote",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 9,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Anybody",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 17,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Heaven's Gate",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 73,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Love",
    "platforms": [
      {
        "platform": "Deezer",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 86,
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
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SR",
            "name": "Suriname",
            "position": 120,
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
            "country": "LR",
            "name": "Liberia",
            "position": 168,
            "movement": -5
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "JA ARA E",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TD",
            "name": "Chad",
            "position": 169,
            "movement": -161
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
            "position": 63,
            "movement": 0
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
            "position": 174,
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
            "position": 180,
            "movement": -38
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
            "position": 168,
            "movement": -1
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
            "position": 198,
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
