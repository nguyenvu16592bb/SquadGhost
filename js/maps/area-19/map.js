/* Map Area 19-1 — Sa mạc sâu cát: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-19/, model js/models/monsters/area-19/. */
export const MAP = {
  "id": "19-1",
  "num": 19,
  "name": "Sa mạc sâu cát",
  "theme": "sandworm",
  "face": "🪱",
  "sky": [
    0.9,
    0.82,
    0.62
  ],
  "ground": "#e8d49a",
  "diff": 19,
  "townHp": 120,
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
  "rewardMul": 2.14,
  "props": {
    "pathColor": "#eed49b",
    "pathStripe": "#e8d49a",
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
        "prop": "sand-dune",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "car",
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
        "prop": "sand-dune",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "car",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
