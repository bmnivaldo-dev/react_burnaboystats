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
export const liveChartsUpdated = "2026-12-02";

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
            "country": "TM",
            "name": "Turkmenistan",
            "position": 21,
            "movement": 18
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 25,
            "movement": 6
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 26,
            "movement": 3
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 28,
            "movement": -3
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 30,
            "movement": 33
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 40,
            "movement": -5
          },
          {
            "country": "BH",
            "name": "Bahrain",
            "position": 47,
            "movement": 109
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 49,
            "movement": 5
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 59,
            "movement": 13
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 65,
            "movement": 10
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 69,
            "movement": 4
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 70,
            "movement": 11
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 72,
            "movement": -9
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 73,
            "movement": -34
          },
          {
            "country": "LT",
            "name": "Lithuania",
            "position": 78,
            "movement": 29
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 81,
            "movement": 17
          },
          {
            "country": "MU",
            "name": "Mauritius",
            "position": 83,
            "movement": 2
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 92,
            "movement": 4
          },
          {
            "country": "MV",
            "name": "Maldives",
            "position": 97,
            "movement": -45
          },
          {
            "country": "MT",
            "name": "Malta",
            "position": 98,
            "movement": 44
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 99,
            "movement": -1
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 100,
            "movement": 23
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 101,
            "movement": 3
          },
          {
            "country": "EE",
            "name": "Estonia",
            "position": 107,
            "movement": 11
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 113,
            "movement": 18
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 127,
            "movement": -23
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 128,
            "movement": -15
          },
          {
            "country": "CZ",
            "name": "Czech Republic",
            "position": 136,
            "movement": 21
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 137,
            "movement": -2
          },
          {
            "country": "FI",
            "name": "Finland",
            "position": 153,
            "movement": 23
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 155,
            "movement": 3
          },
          {
            "country": "LK",
            "name": "Sri Lanka",
            "position": 162,
            "movement": -8
          },
          {
            "country": "KG",
            "name": "Kyrgyzstan",
            "position": 166,
            "movement": -17
          },
          {
            "country": "FR",
            "name": "France",
            "position": 171,
            "movement": -10
          },
          {
            "country": "FM",
            "name": "Micronesia",
            "position": 177,
            "movement": -36
          },
          {
            "country": "UZ",
            "name": "Uzbekistan",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SG",
            "name": "Singapore",
            "position": 188,
            "movement": 2
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 194,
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
            "country": "PH",
            "name": "Philippines",
            "position": 12,
            "movement": 67
          },
          {
            "country": "TR",
            "name": "Turkey",
            "position": 13,
            "movement": -4
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 15,
            "movement": 0
          },
          {
            "country": "PL",
            "name": "Poland",
            "position": 20,
            "movement": 5
          },
          {
            "country": "FR",
            "name": "France",
            "position": 26,
            "movement": 5
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 27,
            "movement": -7
          },
          {
            "country": "VE",
            "name": "Venezuela",
            "position": 27,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 29,
            "movement": -16
          },
          {
            "country": "PY",
            "name": "Paraguay",
            "position": 29,
            "movement": 31
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 30,
            "movement": -10
          },
          {
            "country": "AU",
            "name": "Australia",
            "position": 31,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 31,
            "movement": 25
          },
          {
            "country": "CO",
            "name": "Colombia",
            "position": 31,
            "movement": -17
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 31,
            "movement": -9
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 33,
            "movement": 12
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 38,
            "movement": -13
          },
          {
            "country": "GT",
            "name": "Guatemala",
            "position": 39,
            "movement": 27
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 39,
            "movement": 32
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 43,
            "movement": 16
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 43,
            "movement": -5
          },
          {
            "country": "IL",
            "name": "Israel",
            "position": 47,
            "movement": -27
          },
          {
            "country": "TH",
            "name": "Thailand",
            "position": 49,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 50,
            "movement": null,
            "status": "new"
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 54,
            "movement": -22
          },
          {
            "country": "SI",
            "name": "Slovenia",
            "position": 75,
            "movement": 14
          },
          {
            "country": "SA",
            "name": "Saudi Arabia",
            "position": 77,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AR",
            "name": "Argentina",
            "position": 80,
            "movement": null,
            "status": "new"
          },
          {
            "country": "JM",
            "name": "Jamaica",
            "position": 80,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 80,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 88,
            "movement": null,
            "status": "new"
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 99,
            "movement": -28
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 99,
            "movement": -63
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
            "country": "UK",
            "name": "United Kingdom",
            "position": 48,
            "movement": -1
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 66,
            "movement": -4
          },
          {
            "country": "RU",
            "name": "Russia",
            "position": 72,
            "movement": 6
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 81,
            "movement": -6
          },
          {
            "country": "GR",
            "name": "Greece",
            "position": 82,
            "movement": 0
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 95,
            "movement": 4
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 96,
            "movement": 9
          },
          {
            "country": "HU",
            "name": "Hungary",
            "position": 96,
            "movement": 2
          },
          {
            "country": "HR",
            "name": "Croatia",
            "position": 107,
            "movement": 4
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 109,
            "movement": 16
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 114,
            "movement": -2
          },
          {
            "country": "BG",
            "name": "Bulgaria",
            "position": 118,
            "movement": -2
          },
          {
            "country": "RO",
            "name": "Romania",
            "position": 123,
            "movement": 4
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 131,
            "movement": -10
          },
          {
            "country": "BE",
            "name": "Belgium",
            "position": 134,
            "movement": -9
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 138,
            "movement": -6
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 144,
            "movement": 5
          },
          {
            "country": "UA",
            "name": "Ukraine",
            "position": 146,
            "movement": -17
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 155,
            "movement": 13
          },
          {
            "country": "BY",
            "name": "Belarus",
            "position": 159,
            "movement": -8
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 162,
            "movement": 3
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 168,
            "movement": -9
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 190,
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
            "position": 18,
            "movement": -4
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 21,
            "movement": 11
          },
          {
            "country": "LU",
            "name": "Luxembourg",
            "position": 28,
            "movement": 1
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 53,
            "movement": -14
          },
          {
            "country": "FR",
            "name": "France",
            "position": 58,
            "movement": -11
          },
          {
            "country": "SE",
            "name": "Sweden",
            "position": 69,
            "movement": 29
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 73,
            "movement": 35
          },
          {
            "country": "AE",
            "name": "United Arab Emirates",
            "position": 80,
            "movement": -22
          },
          {
            "country": "NO",
            "name": "Norway",
            "position": 81,
            "movement": 8
          },
          {
            "country": "ES",
            "name": "Spain",
            "position": 85,
            "movement": -21
          },
          {
            "country": "PT",
            "name": "Portugal",
            "position": 87,
            "movement": -13
          },
          {
            "country": "AT",
            "name": "Austria",
            "position": 92,
            "movement": 34
          },
          {
            "country": "WW",
            "name": "Worldwide",
            "position": 106,
            "movement": -14
          },
          {
            "country": "CY",
            "name": "Cyprus",
            "position": 109,
            "movement": -14
          },
          {
            "country": "SK",
            "name": "Slovakia",
            "position": 113,
            "movement": -28
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 161,
            "movement": -23
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 166,
            "movement": -59
          },
          {
            "country": "UY",
            "name": "Uruguay",
            "position": 167,
            "movement": -13
          },
          {
            "country": "IT",
            "name": "Italy",
            "position": 171,
            "movement": -42
          },
          {
            "country": "GB",
            "name": "United Kingdom",
            "position": 185,
            "movement": -37
          },
          {
            "country": "DK",
            "name": "Denmark",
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
            "country": "EE",
            "name": "Estonia",
            "position": 17,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NL",
            "name": "Netherlands",
            "position": 19,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CH",
            "name": "Switzerland",
            "position": 30,
            "movement": 34
          },
          {
            "country": "IE",
            "name": "Ireland",
            "position": 34,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CA",
            "name": "Canada",
            "position": 53,
            "movement": -5
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 55,
            "movement": -5
          },
          {
            "country": "BR",
            "name": "Brazil",
            "position": 56,
            "movement": 20
          },
          {
            "country": "DE",
            "name": "Germany",
            "position": 56,
            "movement": 6
          },
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 73,
            "movement": -7
          },
          {
            "country": "AR",
            "name": "Argentina",
            "position": 76,
            "movement": null,
            "status": "new"
          },
          {
            "country": "DK",
            "name": "Denmark",
            "position": 84,
            "movement": null,
            "status": "new"
          },
          {
            "country": "UK",
            "name": "United Kingdom",
            "position": 102,
            "movement": -24
          },
          {
            "country": "VN",
            "name": "Vietnam",
            "position": 112,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 42,
            "movement": 1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 63,
            "movement": 1
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 73,
            "movement": -56
          },
          {
            "country": "SC",
            "name": "Seychelles",
            "position": 85,
            "movement": 25
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 86,
            "movement": 14
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 93,
            "movement": -44
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 100,
            "movement": 5
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 105,
            "movement": -25
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 106,
            "movement": 16
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 108,
            "movement": -26
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 112,
            "movement": -78
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 121,
            "movement": 2
          },
          {
            "country": "KN",
            "name": "Saint Kitts and Nevis",
            "position": 156,
            "movement": -120
          },
          {
            "country": "BS",
            "name": "The Bahamas",
            "position": 159,
            "movement": -22
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 165,
            "movement": -51
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 174,
            "movement": -115
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 179,
            "movement": -45
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SN",
            "name": "Senegal",
            "position": 194,
            "movement": -11
          },
          {
            "country": "LR",
            "name": "Liberia",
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
    "title": "Ye",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 37,
            "movement": 19
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 63,
            "movement": 1
          },
          {
            "country": "QA",
            "name": "Qatar",
            "position": 95,
            "movement": 28
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 96,
            "movement": -29
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 126,
            "movement": -40
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 126,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 128,
            "movement": 60
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 133,
            "movement": -24
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 139,
            "movement": 34
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 141,
            "movement": 18
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 149,
            "movement": -37
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 153,
            "movement": 5
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 177,
            "movement": -3
          },
          {
            "country": "BJ",
            "name": "Benin",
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
            "country": "DM",
            "name": "Dominica",
            "position": 4,
            "movement": -1
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 57,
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
            "position": 125,
            "movement": -7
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
    "title": "African Giant",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 36,
            "movement": 3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 45,
            "movement": 17
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 75,
            "movement": -16
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 85,
            "movement": -15
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 98,
            "movement": null,
            "status": "new"
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 106,
            "movement": -3
          },
          {
            "country": "AO",
            "name": "Angola",
            "position": 121,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 122,
            "movement": -53
          },
          {
            "country": "ZW",
            "name": "Zimbabwe",
            "position": 135,
            "movement": -45
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 148,
            "movement": null,
            "status": "new"
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 150,
            "movement": -38
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 170,
            "movement": -14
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
            "country": "NA",
            "name": "Namibia",
            "position": 47,
            "movement": -1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 57,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 59,
            "movement": 1
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 62,
            "movement": 1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 155,
            "movement": 3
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
            "country": "MR",
            "name": "Mauritania",
            "position": 51,
            "movement": 92
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 55,
            "movement": 0
          },
          {
            "country": "MG",
            "name": "Madagascar",
            "position": 80,
            "movement": -9
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 98,
            "movement": -14
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 112,
            "movement": 1
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 139,
            "movement": 1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 144,
            "movement": 18
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 161,
            "movement": 20
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 172,
            "movement": 15
          },
          {
            "country": "OM",
            "name": "Oman",
            "position": 185,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 193,
            "movement": null,
            "status": "new"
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
            "movement": -1
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 83,
            "movement": 4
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
            "position": 52,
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
            "position": 14,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 21,
            "movement": 106
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 23,
            "movement": 25
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 40,
            "movement": 4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 66,
            "movement": -24
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 80,
            "movement": -11
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 115,
            "movement": -14
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 126,
            "movement": 2
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 170,
            "movement": -51
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 187,
            "movement": null,
            "status": "new"
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 195,
            "movement": null,
            "status": "new"
          },
          {
            "country": "ML",
            "name": "Mali",
            "position": 198,
            "movement": -102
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
            "position": 27,
            "movement": 2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 154,
            "movement": 1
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
            "position": 13,
            "movement": 0
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 50,
            "movement": 0
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 64,
            "movement": 126
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 65,
            "movement": -15
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 69,
            "movement": -16
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 76,
            "movement": -11
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 85,
            "movement": 1
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 97,
            "movement": 20
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 150,
            "movement": 11
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 178,
            "movement": -47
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
            "position": 32,
            "movement": 2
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
            "position": 17,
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
            "country": "SZ",
            "name": "Swaziland",
            "position": 24,
            "movement": -1
          },
          {
            "country": "DM",
            "name": "Dominica",
            "position": 26,
            "movement": -1
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 30,
            "movement": -2
          },
          {
            "country": "NE",
            "name": "Niger",
            "position": 35,
            "movement": 0
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 64,
            "movement": 2
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 82,
            "movement": 4
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 187,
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
            "position": 31,
            "movement": 28
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 108,
            "movement": 37
          },
          {
            "country": "TD",
            "name": "Chad",
            "position": 179,
            "movement": -54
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
            "movement": 1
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
            "movement": 1
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 43,
            "movement": 10
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 83,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VG",
            "name": "British Virgin Islands",
            "position": 85,
            "movement": null,
            "status": "new"
          },
          {
            "country": "VC",
            "name": "St. Vincent and The Grenadines",
            "position": 89,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 98,
            "movement": 8
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 140,
            "movement": 17
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 141,
            "movement": -38
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 147,
            "movement": 16
          },
          {
            "country": "FJ",
            "name": "Fiji",
            "position": 177,
            "movement": null,
            "status": "new"
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 187,
            "movement": -77
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 199,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 20,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 36,
            "movement": 52
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 37,
            "movement": -1
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 46,
            "movement": -5
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 51,
            "movement": -3
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 51,
            "movement": -8
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 102,
            "movement": 11
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 112,
            "movement": -1
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 126,
            "movement": 7
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 194,
            "movement": -15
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
            "position": 27,
            "movement": 13
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 27,
            "movement": 0
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 34,
            "movement": -2
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 57,
            "movement": 2
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 65,
            "movement": -11
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 104,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 107,
            "movement": 31
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 151,
            "movement": -3
          },
          {
            "country": "CM",
            "name": "Cameroon",
            "position": 157,
            "movement": -16
          },
          {
            "country": "TZ",
            "name": "Tanzania",
            "position": 181,
            "movement": 0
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
            "position": 91,
            "movement": -34
          },
          {
            "country": "MZ",
            "name": "Mozambique",
            "position": 104,
            "movement": 27
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 117,
            "movement": 34
          },
          {
            "country": "KW",
            "name": "Kuwait",
            "position": 152,
            "movement": null,
            "status": "new"
          },
          {
            "country": "LC",
            "name": "St. Lucia",
            "position": 175,
            "movement": -13
          },
          {
            "country": "BM",
            "name": "Bermuda",
            "position": 179,
            "movement": -52
          },
          {
            "country": "GY",
            "name": "Guyana",
            "position": 180,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GM",
            "name": "Gambia",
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
            "country": "NG",
            "name": "Nigeria",
            "position": 189,
            "movement": -10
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
            "position": 63,
            "movement": 20
          },
          {
            "country": "LR",
            "name": "Liberia",
            "position": 68,
            "movement": 8
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 84,
            "movement": -11
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 125,
            "movement": -12
          },
          {
            "country": "MW",
            "name": "Malawi",
            "position": 138,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 156,
            "movement": -22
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
            "position": 157,
            "movement": 4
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
            "country": "LR",
            "name": "Liberia",
            "position": 57,
            "movement": 12
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 60,
            "movement": 0
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 76,
            "movement": -36
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 92,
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
            "position": 44,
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
            "position": 150,
            "movement": -25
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
            "position": 37,
            "movement": -2
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 41,
            "movement": -5
          },
          {
            "country": "BF",
            "name": "Burkina Faso",
            "position": 43,
            "movement": -1
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 74,
            "movement": -1
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 87,
            "movement": -79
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
            "position": 93,
            "movement": 64
          },
          {
            "country": "ZA",
            "name": "South Africa",
            "position": 99,
            "movement": -2
          },
          {
            "country": "NA",
            "name": "Namibia",
            "position": 108,
            "movement": -3
          },
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 119,
            "movement": -25
          },
          {
            "country": "BW",
            "name": "Botswana",
            "position": 133,
            "movement": -23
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
            "position": 27,
            "movement": -1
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
            "position": 54,
            "movement": 4
          },
          {
            "country": "UG",
            "name": "Uganda",
            "position": 76,
            "movement": 4
          },
          {
            "country": "GH",
            "name": "Ghana",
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
    "title": "No Sign Of Weakness",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 32,
            "movement": 0
          },
          {
            "country": "SL",
            "name": "Sierra Leone",
            "position": 34,
            "movement": 136
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 99,
            "movement": -15
          },
          {
            "country": "CV",
            "name": "Cape Verde",
            "position": 133,
            "movement": null,
            "status": "new"
          },
          {
            "country": "BJ",
            "name": "Benin",
            "position": 137,
            "movement": -10
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 187,
            "movement": 6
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
            "position": 186,
            "movement": -6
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
            "position": 169,
            "movement": -43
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
            "country": "TD",
            "name": "Chad",
            "position": 85,
            "movement": null,
            "status": "new"
          },
          {
            "country": "KE",
            "name": "Kenya",
            "position": 116,
            "movement": 15
          },
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 136,
            "movement": 0
          },
          {
            "country": "MR",
            "name": "Mauritania",
            "position": 182,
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
            "country": "VG",
            "name": "British Virgin Islands",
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
    "title": "WE PRAY",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "BN",
            "name": "Brunei Darussalam",
            "position": 81,
            "movement": -7
          },
          {
            "country": "AR",
            "name": "Argentina",
            "position": 105,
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
            "country": "ES",
            "name": "Spain",
            "position": 144,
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
            "country": "NG",
            "name": "Nigeria",
            "position": 66,
            "movement": 1
          },
          {
            "country": "TC",
            "name": "Turks and Caicos",
            "position": 78,
            "movement": null,
            "status": "new"
          },
          {
            "country": "GH",
            "name": "Ghana",
            "position": 186,
            "movement": -17
          }
        ]
      }
    ],
    "kind": "album"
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
            "position": 114,
            "movement": 3
          },
          {
            "country": "GM",
            "name": "Gambia",
            "position": 133,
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
            "position": 151,
            "movement": 14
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
            "position": 136,
            "movement": -5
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
    "title": "My Oasis",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
          {
            "country": "FM",
            "name": "Micronesia",
            "position": 41,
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
    "title": "Jerusalema",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "CZ",
            "name": "Czech Republic",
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
    "title": "Born Winner",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 91,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Bank On It",
    "platforms": [
      {
        "platform": "Apple Music",
        "numberOnes": 0,
        "entries": [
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
    "title": "Baddest",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "SZ",
            "name": "Swaziland",
            "position": 62,
            "movement": 0
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Question",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 122,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "No Panic",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 159,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Normal",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 163,
            "movement": null,
            "status": "new"
          }
        ]
      }
    ],
    "kind": "song"
  },
  {
    "title": "Dey Play",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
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
    "title": "Miss You Bad",
    "platforms": [
      {
        "platform": "iTunes",
        "numberOnes": 0,
        "entries": [
          {
            "country": "NG",
            "name": "Nigeria",
            "position": 183,
            "movement": null,
            "status": "new"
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
            "position": 156,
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
            "position": 186,
            "movement": 3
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
