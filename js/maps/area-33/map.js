/* Map Area 33-1 — Hội chợ hề: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-33/, model js/models/monsters/area-33/. */
export const MAP = {
  "id": "33-1",
  "num": 33,
  "name": "Hội chợ hề",
  "theme": "carnival",
  "face": "🤡",
  "sky": [
    0.7,
    0.82,
    0.98
  ],
  "ground": "#8ab86a",
  "diff": 33,
  "townHp": 160,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 7,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 2.98,
  "props": {
    "pathColor": "#c9d8b0",
    "pathStripe": "#8ab86a",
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
        "prop": "ferris",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "house",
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
        "prop": "ferris",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "house",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
