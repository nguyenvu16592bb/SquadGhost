/* Map Area 21-2 — Ga tàu nhện: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-21/, model js/models/monsters/area-21/. */
export const MAP = {
  "id": "21-2",
  "num": 21,
  "name": "Ga tàu nhện",
  "theme": "spidertrain",
  "face": "🕷️",
  "sky": [
    0.45,
    0.5,
    0.65
  ],
  "ground": "#5d5a55",
  "diff": 21,
  "townHp": 140,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 6,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 2.26,
  "props": {
    "pathColor": "#6e6a65",
    "pathStripe": "#5d5a55",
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
        "prop": "rail-track",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "train-car",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "container",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "rail-track",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "train-car",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
