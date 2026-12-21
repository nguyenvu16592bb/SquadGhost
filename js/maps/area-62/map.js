/* Map Area 62-2 — Hangar ong khổng lồ: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-62/, model js/models/monsters/area-62/. */
export const MAP = {
  "id": "62-2",
  "num": 62,
  "name": "Hangar ong khổng lồ",
  "theme": "hangar",
  "face": "🐝",
  "sky": [
    0.65,
    0.8,
    0.95
  ],
  "ground": "#7a7e88",
  "diff": 62,
  "townHp": 220,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 10,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 4.72,
  "props": {
    "pathColor": "#8a8e98",
    "pathStripe": "#7a7e88",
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
        "prop": "airplane",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "crate",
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
        "prop": "airplane",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "crate",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
