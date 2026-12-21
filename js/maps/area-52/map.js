/* Map Area 52-4 — Đập nước quái: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-52/, model js/models/monsters/area-52/. */
export const MAP = {
  "id": "52-4",
  "num": 52,
  "name": "Đập nước quái",
  "theme": "dam",
  "face": "🌊",
  "sky": [
    0.6,
    0.82,
    0.98
  ],
  "ground": "#7a8a92",
  "diff": 52,
  "townHp": 200,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 9,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 4.12,
  "props": {
    "pathColor": "#8a9aa2",
    "pathStripe": "#7a8a92",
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
        "prop": "barrier",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "pipe",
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
        "prop": "barrier",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
