/* Map Area 89-1 — Nhà kính cây ăn thịt tím. Quái js/monsters/area-89/, model js/models/monsters/area-89/. */
export const MAP = {
  "id": "89-1",
  "num": 89,
  "name": "Nhà kính cây ăn thịt tím",
  "theme": "greenhouse2",
  "face": "🪴",
  "sky": [
    0.6,
    0.85,
    0.9
  ],
  "ground": "#6a8a72",
  "diff": 89,
  "townHp": 260,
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
  "rewardMul": 6.34,
  "props": {
    "pathColor": "#7d9a85",
    "pathStripe": "#6a8a72",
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
        "prop": "lamp",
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
