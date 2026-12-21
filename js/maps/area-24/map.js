/* Map Area 24-4 — Dung nham golem lửa: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-24/, model js/models/monsters/area-24/. */
export const MAP = {
  "id": "24-4",
  "num": 24,
  "name": "Dung nham golem lửa",
  "theme": "lava",
  "face": "🌋",
  "sky": [
    0.5,
    0.3,
    0.28
  ],
  "ground": "#4a3530",
  "diff": 24,
  "townHp": 140,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 7,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 2.44,
  "props": {
    "pathColor": "#5d423c",
    "pathStripe": "#4a3530",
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
