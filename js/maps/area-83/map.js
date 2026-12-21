/* Map Area 83-3 — Thành cháy khổng lồ hơi nước: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-83/, model js/models/monsters/area-83/. */
export const MAP = {
  "id": "83-3",
  "num": 83,
  "name": "Thành cháy khổng lồ hơi nước",
  "theme": "steamgiant",
  "face": "💨",
  "sky": [
    0.65,
    0.45,
    0.38
  ],
  "ground": "#6e5548",
  "diff": 83,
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
  "rewardMul": 5.98,
  "props": {
    "pathColor": "#7f6558",
    "pathStripe": "#6e5548",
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
        "prop": "flame",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "house",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "lava-rock",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "flame",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "house",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
