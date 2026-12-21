/* Map Area 82-2 — Cổng thành khổng lồ: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-82/, model js/models/monsters/area-82/. */
export const MAP = {
  "id": "82-2",
  "num": 82,
  "name": "Cổng thành khổng lồ",
  "theme": "giantgate",
  "face": "🏯",
  "sky": [
    0.68,
    0.86,
    0.98
  ],
  "ground": "#a8b08a",
  "diff": 82,
  "townHp": 260,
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
  "rewardMul": 5.92,
  "props": {
    "pathColor": "#bfc7a2",
    "pathStripe": "#a8b08a",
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
        "prop": "fence",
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
