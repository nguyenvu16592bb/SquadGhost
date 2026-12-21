/* Map Area 29-1 — Sân bay quái thú: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-29/, model js/models/monsters/area-29/. */
export const MAP = {
  "id": "29-1",
  "num": 29,
  "name": "Sân bay quái thú",
  "theme": "airport",
  "face": "✈️",
  "sky": [
    0.65,
    0.82,
    0.98
  ],
  "ground": "#8a94a3",
  "diff": 29,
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
  "rewardMul": 2.74,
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
        "prop": "airplane",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "crate",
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
        "prop": "airplane",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "crate",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
