/* Map Area 63-3 — Ga metro khủng long: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-63/, model js/models/monsters/area-63/. */
export const MAP = {
  "id": "63-3",
  "num": 63,
  "name": "Ga metro khủng long",
  "theme": "metrodino",
  "face": "🦖",
  "sky": [
    0.35,
    0.45,
    0.65
  ],
  "ground": "#565d68",
  "diff": 63,
  "townHp": 220,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 10,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 4.78,
  "props": {
    "pathColor": "#6a7280",
    "pathStripe": "#565d68",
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
        "prop": "rail-track",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "train-car",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "station-pillar",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "rail-track",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "train-car",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
