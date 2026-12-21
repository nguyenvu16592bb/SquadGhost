/* Map Area 80-4 — Hang pha lê thú xương: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-80/, model js/models/monsters/area-80/. */
export const MAP = {
  "id": "80-4",
  "num": 80,
  "name": "Hang pha lê thú xương",
  "theme": "bonebeast",
  "face": "🦴",
  "sky": [
    0.25,
    0.35,
    0.58
  ],
  "ground": "#3d4a5e",
  "diff": 80,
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
  "rewardMul": 5.8,
  "props": {
    "pathColor": "#4d5a6e",
    "pathStripe": "#3d4a5e",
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
        "prop": "crystal",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "rock",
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
        "prop": "crystal",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "rock",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
