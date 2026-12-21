/* Map Area 61-1 — Nhà kính cây ăn thịt: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-61/, model js/models/monsters/area-61/. */
export const MAP = {
  "id": "61-1",
  "num": 61,
  "name": "Nhà kính cây ăn thịt",
  "theme": "greenhouse",
  "face": "🌿",
  "sky": [
    0.55,
    0.8,
    0.85
  ],
  "ground": "#5d7a6a",
  "diff": 61,
  "townHp": 220,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 10,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 4.66,
  "props": {
    "pathColor": "#6e8a7a",
    "pathStripe": "#5d7a6a",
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
        "prop": "greenhouse",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "alien-tank",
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
        "prop": "greenhouse",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "alien-tank",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
