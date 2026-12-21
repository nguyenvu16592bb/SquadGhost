/* Map Area 40-4 — Sân thượng bạch tuộc: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-40/, model js/models/monsters/area-40/. */
export const MAP = {
  "id": "40-4",
  "num": 40,
  "name": "Sân thượng bạch tuộc",
  "theme": "roofoctopus",
  "face": "🐙",
  "sky": [
    0.55,
    0.75,
    0.95
  ],
  "ground": "#6a7280",
  "diff": 40,
  "townHp": 180,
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
  "rewardMul": 3.4,
  "props": {
    "pathColor": "#7d8593",
    "pathStripe": "#6a7280",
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
        "prop": "rooftop-unit",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "building-block",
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
        "prop": "rooftop-unit",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "building-block",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
