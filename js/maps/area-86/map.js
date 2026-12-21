/* Map Area 86-2 — Nhà máy dầu sa mạc bọ cạp. Quái js/monsters/area-86/, model js/models/monsters/area-86/. */
export const MAP = {
  "id": "86-2",
  "num": 86,
  "name": "Nhà máy dầu sa mạc bọ cạp",
  "theme": "oilscorpion",
  "face": "🦂",
  "sky": [
    0.88,
    0.8,
    0.6
  ],
  "ground": "#e8d49a",
  "diff": 86,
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
  "rewardMul": 6.16,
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
        "prop": "oil-tank",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "pipe",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "barrel",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "oil-tank",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "pipe",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
