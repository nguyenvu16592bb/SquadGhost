/* Map Area 8-1 — Tuyết yeti: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-08/, model js/models/monsters/area-08/. */
export const MAP = {
  "id": "8-1",
  "num": 8,
  "name": "Tuyết yeti",
  "theme": "snow2",
  "face": "🦣",
  "sky": [
    0.75,
    0.85,
    0.98
  ],
  "ground": "#eef4fa",
  "diff": 8,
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
  "rewardMul": 1.48,
  "props": {
    "pathColor": "#ffffff",
    "pathStripe": "#eef4fa",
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
        "prop": "pine-snow",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "ice-block",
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
        "prop": "pine-snow",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "ice-block",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
