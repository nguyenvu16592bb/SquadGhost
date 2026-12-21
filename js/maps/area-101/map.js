/* Map Area 101-1 — Lab não bạch tuộc. Quái js/monsters/area-101/, model js/models/monsters/area-101/. */
export const MAP = {
  "id": "101-1",
  "num": 101,
  "name": "Lab não bạch tuộc",
  "theme": "brainlab",
  "face": "🧠",
  "sky": [
    0.45,
    0.7,
    0.88
  ],
  "ground": "#7d9ab0",
  "diff": 101,
  "townHp": 300,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 13,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 7.06,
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
        "prop": "pipe",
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
