/* Map Area 10-3 — Đấu trường cầu đen: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-10/, model js/models/monsters/area-10/. */
export const MAP = {
  "id": "10-3",
  "num": 10,
  "name": "Đấu trường cầu đen",
  "theme": "arena2",
  "face": "⚫",
  "sky": [
    0.35,
    0.45,
    0.7
  ],
  "ground": "#8a94a3",
  "diff": 10,
  "townHp": 120,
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
  "rewardMul": 1.6,
  "props": {
    "pathColor": "#a9b2c0",
    "pathStripe": "#8a94a3",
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
        "prop": "black-ball",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "pillar",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "barrier",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "black-ball",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "pillar",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
