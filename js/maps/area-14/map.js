/* Map Area 14-2 — Dưới nước bạch tuộc: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-14/, model js/models/monsters/area-14/. */
export const MAP = {
  "id": "14-2",
  "num": 14,
  "name": "Dưới nước bạch tuộc",
  "theme": "underwater",
  "face": "🐙",
  "sky": [
    0.2,
    0.55,
    0.8
  ],
  "ground": "#2a6a8a",
  "diff": 14,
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
  "rewardMul": 1.84,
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
