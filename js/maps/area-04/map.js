/* Map Area 4-2 — Chùa hoa anh đào: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-04/, model js/models/monsters/area-04/. */
export const MAP = {
  "id": "4-2",
  "num": 4,
  "name": "Chùa hoa anh đào",
  "theme": "temple",
  "face": "🌸",
  "sky": [
    0.65,
    0.8,
    0.95
  ],
  "ground": "#8a9a6a",
  "diff": 4,
  "townHp": 100,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 5,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 1.24,
  "props": {
    "pathColor": "#c9c2b2",
    "pathStripe": "#8a9a6a",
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
        "prop": "sakura-tree",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "temple",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "lamp",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "sakura-tree",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "temple",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
