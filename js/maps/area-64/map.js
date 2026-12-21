/* Map Area 64-4 — Giàn khoan quái biển dài: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-64/, model js/models/monsters/area-64/. */
export const MAP = {
  "id": "64-4",
  "num": 64,
  "name": "Giàn khoan quái biển dài",
  "theme": "oilseaserpent",
  "face": "🐉",
  "sky": [
    0.8,
    0.65,
    0.55
  ],
  "ground": "#6a6e78",
  "diff": 64,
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
  "rewardMul": 4.84,
  "props": {
    "pathColor": "#7a7e88",
    "pathStripe": "#6a6e78",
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
        "prop": "crane",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "pipe",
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
        "prop": "crane",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "pipe",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
