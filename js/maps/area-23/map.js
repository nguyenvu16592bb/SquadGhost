/* Map Area 23-3 — Nhà máy độc: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-23/, model js/models/monsters/area-23/. */
export const MAP = {
  "id": "23-3",
  "num": 23,
  "name": "Nhà máy độc",
  "theme": "toxic",
  "face": "☣️",
  "sky": [
    0.4,
    0.6,
    0.5
  ],
  "ground": "#5d6e55",
  "diff": 23,
  "townHp": 140,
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
  "rewardMul": 2.38,
  "props": {
    "pathColor": "#6e7f65",
    "pathStripe": "#5d6e55",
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
        "prop": "toxic-tank",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "pipe",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "barrel",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "toxic-tank",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "pipe",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
