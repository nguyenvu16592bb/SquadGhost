/* Map Area 51-3 — Nhà máy điện: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-51/, model js/models/monsters/area-51/. */
export const MAP = {
  "id": "51-3",
  "num": 51,
  "name": "Nhà máy điện",
  "theme": "powerplant",
  "face": "⚡",
  "sky": [
    0.5,
    0.68,
    0.9
  ],
  "ground": "#6a7078",
  "diff": 51,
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
  "rewardMul": 4.06,
  "props": {
    "pathColor": "#7d8593",
    "pathStripe": "#6a7078",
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
        "prop": "pipe",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "barrel",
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
        "prop": "pipe",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "barrel",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
