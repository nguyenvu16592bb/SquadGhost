/* Map Area 87-3 — Hang băng minotaur. Quái js/monsters/area-87/, model js/models/monsters/area-87/. */
export const MAP = {
  "id": "87-3",
  "num": 87,
  "name": "Hang băng minotaur",
  "theme": "iceminotaur",
  "face": "🐂",
  "sky": [
    0.6,
    0.8,
    0.95
  ],
  "ground": "#cfe6f5",
  "diff": 87,
  "townHp": 260,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 12,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 6.22,
  "props": {
    "pathColor": "#eef4fa",
    "pathStripe": "#cfe6f5",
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
        "prop": "ice-block",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "crystal",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "pillar",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "ice-block",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "crystal",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
