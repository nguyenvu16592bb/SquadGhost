/* Map Area 25-1 — Vườn hoa quái: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-25/, model js/models/monsters/area-25/. */
export const MAP = {
  "id": "25-1",
  "num": 25,
  "name": "Vườn hoa quái",
  "theme": "garden",
  "face": "🌺",
  "sky": [
    0.65,
    0.85,
    0.95
  ],
  "ground": "#7ab86a",
  "diff": 25,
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
  "rewardMul": 2.5,
  "props": {
    "pathColor": "#c9e0b8",
    "pathStripe": "#7ab86a",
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
        "prop": "tree",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "fence",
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
        "prop": "tree",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
