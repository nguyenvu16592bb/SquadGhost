/* Map Area 75-3 — Rừng khổng lồ tóc vàng: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-75/, model js/models/monsters/area-75/. */
export const MAP = {
  "id": "75-3",
  "num": 75,
  "name": "Rừng khổng lồ tóc vàng",
  "theme": "giantforest",
  "face": "🌳",
  "sky": [
    0.55,
    0.85,
    0.92
  ],
  "ground": "#5d8a4d",
  "diff": 75,
  "townHp": 240,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 11,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 5.5,
  "props": {
    "pathColor": "#74b354",
    "pathStripe": "#5d8a4d",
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
        "prop": "tree",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "log",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "stump",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "tree",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "log",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
