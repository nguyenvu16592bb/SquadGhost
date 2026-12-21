/* Map Area 32-4 — Mall thang cuốn: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-32/, model js/models/monsters/area-32/. */
export const MAP = {
  "id": "32-4",
  "num": 32,
  "name": "Mall thang cuốn",
  "theme": "mall",
  "face": "🛍️",
  "sky": [
    0.65,
    0.78,
    0.95
  ],
  "ground": "#9ab0c8",
  "diff": 32,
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
  "rewardMul": 2.92,
  "props": {
    "pathColor": "#b8c8dc",
    "pathStripe": "#9ab0c8",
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
