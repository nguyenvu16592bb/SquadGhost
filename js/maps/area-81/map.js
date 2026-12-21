/* Map Area 81-1 — Nông trại gorilla cầm đá: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-81/, model js/models/monsters/area-81/. */
export const MAP = {
  "id": "81-1",
  "num": 81,
  "name": "Nông trại gorilla cầm đá",
  "theme": "gorillafarm",
  "face": "🦍",
  "sky": [
    0.65,
    0.87,
    0.98
  ],
  "ground": "#a8b87e",
  "diff": 81,
  "townHp": 260,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 11,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 5.86,
  "props": {
    "pathColor": "#c9d8a8",
    "pathStripe": "#a8b87e",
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
        "prop": "barn",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "windmill",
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
        "prop": "barn",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "windmill",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
