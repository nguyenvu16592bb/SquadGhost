/* Map Area 6-3 — Sa mạc golem đá: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-06/, model js/models/monsters/area-06/. */
export const MAP = {
  "id": "6-3",
  "num": 6,
  "name": "Sa mạc golem đá",
  "theme": "desert2",
  "face": "🏜️",
  "sky": [
    0.85,
    0.8,
    0.6
  ],
  "ground": "#e8d49a",
  "diff": 6,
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
  "rewardMul": 1.36,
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
        "prop": "cactus",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "watchtower",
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
        "prop": "cactus",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "watchtower",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
