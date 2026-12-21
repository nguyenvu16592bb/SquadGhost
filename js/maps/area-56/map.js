/* Map Area 56-4 — Đầm lầy quái: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-56/, model js/models/monsters/area-56/. */
export const MAP = {
  "id": "56-4",
  "num": 56,
  "name": "Đầm lầy quái",
  "theme": "swamp",
  "face": "🐸",
  "sky": [
    0.5,
    0.72,
    0.62
  ],
  "ground": "#5d7a4d",
  "diff": 56,
  "townHp": 200,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 9,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 4.36,
  "props": {
    "pathColor": "#6e8a5d",
    "pathStripe": "#5d7a4d",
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
        "prop": "tree",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "log",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "toxic-tank",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "tree",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "log",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
