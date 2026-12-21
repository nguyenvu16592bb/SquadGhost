/* Map Area 12-4 — Đấu trường Boss tím: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-12/, model js/models/monsters/area-12/. */
export const MAP = {
  "id": "12-4",
  "num": 12,
  "name": "Đấu trường Boss tím",
  "theme": "bossarena2",
  "face": "👹",
  "sky": [
    0.3,
    0.25,
    0.55
  ],
  "ground": "#4a3a6a",
  "diff": 12,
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
  "rewardMul": 1.72,
  "props": {
    "pathColor": "#5d4a80",
    "pathStripe": "#4a3a6a",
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
        "prop": "boss-ring",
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
        "prop": "boss-ring",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
