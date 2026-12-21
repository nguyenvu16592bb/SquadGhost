/* Map Area 72-4 — Tổ alien nhện trứng: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-72/, model js/models/monsters/area-72/. */
export const MAP = {
  "id": "72-4",
  "num": 72,
  "name": "Tổ alien nhện trứng",
  "theme": "aliennest",
  "face": "🥚",
  "sky": [
    0.35,
    0.25,
    0.5
  ],
  "ground": "#5d3a4a",
  "diff": 72,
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
  "rewardMul": 5.32,
  "props": {
    "pathColor": "#6e4a5a",
    "pathStripe": "#5d3a4a",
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
        "prop": "alien-egg",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "purple-crystal",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "rock",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "alien-egg",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "purple-crystal",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
