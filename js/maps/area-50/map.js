/* Map Area 50-2 — Hầm metro: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-50/, model js/models/monsters/area-50/. */
export const MAP = {
  "id": "50-2",
  "num": 50,
  "name": "Hầm metro",
  "theme": "metro",
  "face": "🚇",
  "sky": [
    0.25,
    0.32,
    0.5
  ],
  "ground": "#4d525c",
  "diff": 50,
  "townHp": 200,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 9,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 4.0,
  "props": {
    "pathColor": "#5d6470",
    "pathStripe": "#4d525c",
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
