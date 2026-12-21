/* Map Area 60-4 — Cảng cướp biển: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-60/, model js/models/monsters/area-60/. */
export const MAP = {
  "id": "60-4",
  "num": 60,
  "name": "Cảng cướp biển",
  "theme": "pirate",
  "face": "🏴‍☠️",
  "sky": [
    0.6,
    0.8,
    0.95
  ],
  "ground": "#7a6a55",
  "diff": 60,
  "townHp": 220,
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
  "rewardMul": 4.6,
  "props": {
    "pathColor": "#8a7a65",
    "pathStripe": "#7a6a55",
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
        "prop": "crane",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "container",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "barrel",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "crane",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "container",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
