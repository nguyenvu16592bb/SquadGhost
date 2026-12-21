/* Map Area 47-3 — Đấu trường cầu đen chúa: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-47/, model js/models/monsters/area-47/. */
export const MAP = {
  "id": "47-3",
  "num": 47,
  "name": "Đấu trường cầu đen chúa",
  "theme": "arena3",
  "face": "🌑",
  "sky": [
    0.3,
    0.4,
    0.68
  ],
  "ground": "#7d8593",
  "diff": 47,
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
  "rewardMul": 3.82,
  "props": {
    "pathColor": "#99a2b2",
    "pathStripe": "#7d8593",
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
        "prop": "black-ball",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "pillar",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "purple-crystal",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "black-ball",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "pillar",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
