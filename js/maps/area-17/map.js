/* Map Area 17-2 — Đền rừng rắn thần: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-17/, model js/models/monsters/area-17/. */
export const MAP = {
  "id": "17-2",
  "num": 17,
  "name": "Đền rừng rắn thần",
  "theme": "jungletemple",
  "face": "🐍",
  "sky": [
    0.55,
    0.8,
    0.65
  ],
  "ground": "#6a8a55",
  "diff": 17,
  "townHp": 120,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 6,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 2.02,
  "props": {
    "pathColor": "#c9c2a8",
    "pathStripe": "#6a8a55",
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
        "prop": "jungle-temple",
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
        "prop": "lamp",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "jungle-temple",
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
