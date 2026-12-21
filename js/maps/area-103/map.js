/* Map Area 103-3 — Núi tuyết cáp treo yeti. Quái js/monsters/area-103/, model js/models/monsters/area-103/. */
export const MAP = {
  "id": "103-3",
  "num": 103,
  "name": "Núi tuyết cáp treo yeti",
  "theme": "cableyeti",
  "face": "🚡",
  "sky": [
    0.78,
    0.88,
    0.99
  ],
  "ground": "#eef4fa",
  "diff": 103,
  "townHp": 300,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 13,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 7.18,
  "props": {
    "pathColor": "#ffffff",
    "pathStripe": "#eef4fa",
    "wallColor": "#c9c0aa",
    "wallRoof": "#3d4a5c",
    "roofColor": "#3d4a5c",
    "houseWall": "#efe6d4",
    "leafColor": "#35853a",
    "houses": [],
    "trees": [],
    "crates": [
      [
        -6,
        4
      ],
      [
        6,
        4
      ],
      [
        -6,
        -6
      ],
      [
        6,
        -6
      ]
    ],
    "sandbags": [
      [
        -3,
        8,
        0
      ],
      [
        3,
        8,
        0
      ]
    ],
    "barriers": [
      [
        -7,
        0,
        18
      ],
      [
        7,
        0,
        -18
      ]
    ],
    "fences": [],
    "rocks": 10,
    "themeProps": [
      {
        "prop": "cable-car",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "pine-snow",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "house",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "cable-car",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "pine-snow",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
