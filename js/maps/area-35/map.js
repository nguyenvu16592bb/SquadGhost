/* Map Area 35-3 — Nữ hoàng nhện tím: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-35/, model js/models/monsters/area-35/. */
export const MAP = {
  "id": "35-3",
  "num": 35,
  "name": "Nữ hoàng nhện tím",
  "theme": "spiderqueen",
  "face": "🕸️",
  "sky": [
    0.28,
    0.22,
    0.5
  ],
  "ground": "#3d3055",
  "diff": 35,
  "townHp": 160,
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
  "rewardMul": 3.1,
  "props": {
    "pathColor": "#4d3f68",
    "pathStripe": "#3d3055",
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
        "prop": "purple-crystal",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "crystal",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "pillar",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "purple-crystal",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "crystal",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
