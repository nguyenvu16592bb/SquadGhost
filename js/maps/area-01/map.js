/* Map Area 1-1 — Phố neon hành tây: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-01/, model js/models/monsters/area-01/. */
export const MAP = {
  "id": "1-1",
  "num": 1,
  "name": "Phố neon hành tây",
  "theme": "neon",
  "face": "🧅",
  "sky": [
    0.25,
    0.3,
    0.55
  ],
  "ground": "#4a4f5e",
  "diff": 1,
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
  "rewardMul": 1.06,
  "props": {
    "pathColor": "#5d6474",
    "pathStripe": "#4a4f5e",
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
        "prop": "neon-sign",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "car",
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
        "prop": "neon-sign",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "car",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
