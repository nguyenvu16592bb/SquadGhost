/* Map Area 67-3 — Cống độc blob: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-67/, model js/models/monsters/area-67/. */
export const MAP = {
  "id": "67-3",
  "num": 67,
  "name": "Cống độc blob",
  "theme": "sewerblob",
  "face": "🟢",
  "sky": [
    0.35,
    0.55,
    0.5
  ],
  "ground": "#4d6e52",
  "diff": 67,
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
  "rewardMul": 5.02,
  "props": {
    "pathColor": "#5d7f65",
    "pathStripe": "#4d6e52",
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
        "prop": "toxic-tank",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "barrel",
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
        "prop": "toxic-tank",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
