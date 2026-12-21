/* Map Area 18-4 — Mall mech: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-18/, model js/models/monsters/area-18/. */
export const MAP = {
  "id": "18-4",
  "num": 18,
  "name": "Mall mech",
  "theme": "mallmech",
  "face": "🏬",
  "sky": [
    0.6,
    0.65,
    0.9
  ],
  "ground": "#8a94b0",
  "diff": 18,
  "townHp": 120,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 6,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 2.08,
  "props": {
    "pathColor": "#a9b2c8",
    "pathStripe": "#8a94b0",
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
        "prop": "escalator",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "neon-sign",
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
        "prop": "escalator",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "neon-sign",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
