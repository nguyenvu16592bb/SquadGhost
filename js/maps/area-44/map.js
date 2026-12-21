/* Map Area 44-4 — Lab alien chúa: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-44/, model js/models/monsters/area-44/. */
export const MAP = {
  "id": "44-4",
  "num": 44,
  "name": "Lab alien chúa",
  "theme": "lab2",
  "face": "🛸",
  "sky": [
    0.4,
    0.65,
    0.88
  ],
  "ground": "#7d9ab0",
  "diff": 44,
  "townHp": 180,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 8,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 3.64,
  "props": {
    "pathColor": "#a8c4d8",
    "pathStripe": "#7d9ab0",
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
        "prop": "alien-tank",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "lab-console",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "pipe",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "alien-tank",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "lab-console",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
