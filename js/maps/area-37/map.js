/* Map Area 37-1 — Phố cũ chó mắt đỏ: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-37/, model js/models/monsters/area-37/. */
export const MAP = {
  "id": "37-1",
  "num": 37,
  "name": "Phố cũ chó mắt đỏ",
  "theme": "oldtown2",
  "face": "🐺",
  "sky": [
    0.35,
    0.4,
    0.6
  ],
  "ground": "#6a6258",
  "diff": 37,
  "townHp": 160,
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
  "rewardMul": 3.22,
  "props": {
    "pathColor": "#7d7568",
    "pathStripe": "#6a6258",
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
