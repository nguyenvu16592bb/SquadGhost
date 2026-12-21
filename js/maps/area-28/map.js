/* Map Area 28-4 — Cống xanh: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-28/, model js/models/monsters/area-28/. */
export const MAP = {
  "id": "28-4",
  "num": 28,
  "name": "Cống xanh",
  "theme": "sewer",
  "face": "🐀",
  "sky": [
    0.3,
    0.45,
    0.42
  ],
  "ground": "#4a5d52",
  "diff": 28,
  "townHp": 140,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 7,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 2.68,
  "props": {
    "pathColor": "#5d6e65",
    "pathStripe": "#4a5d52",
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
        "prop": "pipe",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "barrel",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "toxic-tank",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "pipe",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "barrel",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
