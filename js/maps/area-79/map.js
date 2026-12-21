/* Map Area 79-3 — Làng cháy khổng lồ đỏ: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-79/, model js/models/monsters/area-79/. */
export const MAP = {
  "id": "79-3",
  "num": 79,
  "name": "Làng cháy khổng lồ đỏ",
  "theme": "redgiantvillage",
  "face": "🔥",
  "sky": [
    0.7,
    0.55,
    0.45
  ],
  "ground": "#7a6255",
  "diff": 79,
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
  "rewardMul": 5.74,
  "props": {
    "pathColor": "#8a7265",
    "pathStripe": "#7a6255",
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
        "prop": "flame",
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
        "prop": "fence",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "flame",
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
