/* Map Area 11-2 — Thành cháy titan: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-11/, model js/models/monsters/area-11/. */
export const MAP = {
  "id": "11-2",
  "num": 11,
  "name": "Thành cháy titan",
  "theme": "burning2",
  "face": "🔥",
  "sky": [
    0.6,
    0.45,
    0.4
  ],
  "ground": "#6a5548",
  "diff": 11,
  "townHp": 120,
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
  "rewardMul": 1.66,
  "props": {
    "pathColor": "#7d6555",
    "pathStripe": "#6a5548",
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
        "prop": "barrier",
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
