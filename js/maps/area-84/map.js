/* Map Area 84-4 — Đồng cỏ Boss khổng lồ: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-84/, model js/models/monsters/area-84/. */
export const MAP = {
  "id": "84-4",
  "num": 84,
  "name": "Đồng cỏ Boss khổng lồ",
  "theme": "giantmeadow",
  "face": "🌾",
  "sky": [
    0.65,
    0.88,
    0.99
  ],
  "ground": "#8ab86a",
  "diff": 84,
  "townHp": 260,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 12,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 6.04,
  "props": {
    "pathColor": "#a8d88a",
    "pathStripe": "#8ab86a",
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
        "prop": "fence",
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
        "prop": "crate",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "fence",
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
