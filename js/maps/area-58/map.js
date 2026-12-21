/* Map Area 58-2 — Rừng nấm độc: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-58/, model js/models/monsters/area-58/. */
export const MAP = {
  "id": "58-2",
  "num": 58,
  "name": "Rừng nấm độc",
  "theme": "mushroom",
  "face": "🍄",
  "sky": [
    0.45,
    0.65,
    0.8
  ],
  "ground": "#6a7a5d",
  "diff": 58,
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
  "rewardMul": 4.48,
  "props": {
    "pathColor": "#7d8a6d",
    "pathStripe": "#6a7a5d",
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
        "prop": "crystal",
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
        "prop": "tree",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "crystal",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
