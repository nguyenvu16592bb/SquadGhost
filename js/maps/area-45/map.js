/* Map Area 45-1 — Tuyết băng golem: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-45/, model js/models/monsters/area-45/. */
export const MAP = {
  "id": "45-1",
  "num": 45,
  "name": "Tuyết băng golem",
  "theme": "icegolem",
  "face": "🧊",
  "sky": [
    0.78,
    0.88,
    0.99
  ],
  "ground": "#eef4fa",
  "diff": 45,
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
  "rewardMul": 3.7,
  "props": {
    "pathColor": "#ffffff",
    "pathStripe": "#eef4fa",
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
        "prop": "pine-snow",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "ice-block",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "rock",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "pine-snow",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "ice-block",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
