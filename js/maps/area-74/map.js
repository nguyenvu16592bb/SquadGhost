/* Map Area 74-2 — Phố cổ khổng lồ bò: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-74/, model js/models/monsters/area-74/. */
export const MAP = {
  "id": "74-2",
  "num": 74,
  "name": "Phố cổ khổng lồ bò",
  "theme": "giantoldtown",
  "face": "🏘️",
  "sky": [
    0.7,
    0.85,
    0.97
  ],
  "ground": "#a89a7e",
  "diff": 74,
  "townHp": 240,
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
  "rewardMul": 5.44,
  "props": {
    "pathColor": "#bdb096",
    "pathStripe": "#a89a7e",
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
        "prop": "house",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "lamp",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "crate",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "house",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "lamp",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
