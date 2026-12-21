/* Map Area 7-2 — Lab alien: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-07/, model js/models/monsters/area-07/. */
export const MAP = {
  "id": "7-2",
  "num": 7,
  "name": "Lab alien",
  "theme": "lab",
  "face": "👽",
  "sky": [
    0.4,
    0.7,
    0.85
  ],
  "ground": "#7d9ab0",
  "diff": 7,
  "townHp": 100,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 5,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 1.42,
  "props": {
    "pathColor": "#a8c4d8",
    "pathStripe": "#7d9ab0",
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
        "prop": "alien-tank",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "lab-console",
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
        "prop": "alien-tank",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "lab-console",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
