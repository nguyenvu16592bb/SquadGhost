/* Map Area 54-2 — Căn cứ mặt trăng: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-54/, model js/models/monsters/area-54/. */
export const MAP = {
  "id": "54-2",
  "num": 54,
  "name": "Căn cứ mặt trăng",
  "theme": "moon",
  "face": "🌕",
  "sky": [
    0.05,
    0.08,
    0.2
  ],
  "ground": "#8a8f9a",
  "diff": 54,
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
  "rewardMul": 4.24,
  "props": {
    "pathColor": "#9aa0aa",
    "pathStripe": "#8a8f9a",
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
        "prop": "space-portal",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "solar-panel",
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
        "prop": "space-portal",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "solar-panel",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
