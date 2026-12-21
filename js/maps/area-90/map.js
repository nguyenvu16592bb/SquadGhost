/* Map Area 90-2 — Thành núi lửa quỷ lửa. Quái js/monsters/area-90/, model js/models/monsters/area-90/. */
export const MAP = {
  "id": "90-2",
  "num": 90,
  "name": "Thành núi lửa quỷ lửa",
  "theme": "volcanodevil",
  "face": "😈",
  "sky": [
    0.65,
    0.42,
    0.35
  ],
  "ground": "#5d423c",
  "diff": 90,
  "townHp": 280,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 12,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 6.4,
  "props": {
    "pathColor": "#6e5048",
    "pathStripe": "#5d423c",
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
        "prop": "castle-wall",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "lava-pool",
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
        "prop": "castle-wall",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "lava-pool",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
