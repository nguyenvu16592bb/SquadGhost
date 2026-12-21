/* Map Area 77-1 — Tường thành khổng lồ giáp cơ: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-77/, model js/models/monsters/area-77/. */
export const MAP = {
  "id": "77-1",
  "num": 77,
  "name": "Tường thành khổng lồ giáp cơ",
  "theme": "armoredgiant",
  "face": "🛡️",
  "sky": [
    0.65,
    0.85,
    0.98
  ],
  "ground": "#9aa87e",
  "diff": 77,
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
  "rewardMul": 5.62,
  "props": {
    "pathColor": "#b8c49a",
    "pathStripe": "#9aa87e",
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
        "prop": "castle-wall",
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
        "prop": "crate",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "castle-wall",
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
