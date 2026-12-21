/* Map Area 43-3 — Sa mạc cổ thành xác ướp: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-43/, model js/models/monsters/area-43/. */
export const MAP = {
  "id": "43-3",
  "num": 43,
  "name": "Sa mạc cổ thành xác ướp",
  "theme": "mummy",
  "face": "🏺",
  "sky": [
    0.88,
    0.8,
    0.6
  ],
  "ground": "#e8d49a",
  "diff": 43,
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
  "rewardMul": 3.58,
  "props": {
    "pathColor": "#eed49b",
    "pathStripe": "#e8d49a",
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
        "prop": "watchtower",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "cactus",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "rock",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "watchtower",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "cactus",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
