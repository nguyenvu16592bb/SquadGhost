/* Map Area 107-3 — Đường hầm dưới nước bạch tuộc san hô. Quái js/monsters/area-107/, model js/models/monsters/area-107/. */
export const MAP = {
  "id": "107-3",
  "num": 107,
  "name": "Đường hầm dưới nước bạch tuộc san hô",
  "theme": "coraltunnel",
  "face": "🪸",
  "sky": [
    0.2,
    0.55,
    0.82
  ],
  "ground": "#2a6a8a",
  "diff": 107,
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
  "rewardMul": 7.42,
  "props": {
    "pathColor": "#35809e",
    "pathStripe": "#2a6a8a",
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
        "prop": "coral",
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
        "prop": "ice-block",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "coral",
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
