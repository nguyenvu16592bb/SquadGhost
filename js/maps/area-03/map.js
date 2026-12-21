/* Map Area 3-3 — Ga tàu zombie: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-03/, model js/models/monsters/area-03/. */
export const MAP = {
  "id": "3-3",
  "num": 3,
  "name": "Ga tàu zombie",
  "theme": "station2",
  "face": "🚆",
  "sky": [
    0.3,
    0.35,
    0.5
  ],
  "ground": "#565d68",
  "diff": 3,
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
  "rewardMul": 1.18,
  "props": {
    "pathColor": "#6a7280",
    "pathStripe": "#565d68",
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
        "prop": "station-pillar",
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
        "prop": "rail-track",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "station-pillar",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
