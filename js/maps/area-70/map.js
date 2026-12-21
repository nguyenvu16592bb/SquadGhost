/* Map Area 70-2 — Bảo tàng khủng long sống: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-70/, model js/models/monsters/area-70/. */
export const MAP = {
  "id": "70-2",
  "num": 70,
  "name": "Bảo tàng khủng long sống",
  "theme": "dinomuseum",
  "face": "🦕",
  "sky": [
    0.75,
    0.82,
    0.94
  ],
  "ground": "#b8b0a0",
  "diff": 70,
  "townHp": 240,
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
  "rewardMul": 5.2,
  "props": {
    "pathColor": "#c9c2b2",
    "pathStripe": "#b8b0a0",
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
        "prop": "pillar",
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
        "prop": "lamp",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "pillar",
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
