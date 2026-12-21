/* Map Area 102-2 — Mỏ dung nham quỷ. Quái js/monsters/area-102/, model js/models/monsters/area-102/. */
export const MAP = {
  "id": "102-2",
  "num": 102,
  "name": "Mỏ dung nham quỷ",
  "theme": "lavamine",
  "face": "⛏️",
  "sky": [
    0.55,
    0.35,
    0.3
  ],
  "ground": "#4d3530",
  "diff": 102,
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
  "rewardMul": 7.12,
  "props": {
    "pathColor": "#5d423c",
    "pathStripe": "#4d3530",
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
        "prop": "lava-pool",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "lava-rock",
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
        "prop": "lava-pool",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "lava-rock",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
