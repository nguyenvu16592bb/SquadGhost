/* Map Area 59-3 — Đảo núi lửa: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-59/, model js/models/monsters/area-59/. */
export const MAP = {
  "id": "59-3",
  "num": 59,
  "name": "Đảo núi lửa",
  "theme": "volcano",
  "face": "🌋",
  "sky": [
    0.72,
    0.5,
    0.4
  ],
  "ground": "#5d4a42",
  "diff": 59,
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
  "rewardMul": 4.54,
  "props": {
    "pathColor": "#6e584e",
    "pathStripe": "#5d4a42",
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
        "prop": "lava-pool",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "lava-rock",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "flame",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "lava-pool",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "lava-rock",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
