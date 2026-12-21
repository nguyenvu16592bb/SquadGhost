/* Map Area 96-4 — Tổ alien nhện trứng đỏ. Quái js/monsters/area-96/, model js/models/monsters/area-96/. */
export const MAP = {
  "id": "96-4",
  "num": 96,
  "name": "Tổ alien nhện trứng đỏ",
  "theme": "aliennestred",
  "face": "🥚",
  "sky": [
    0.38,
    0.26,
    0.52
  ],
  "ground": "#5d3545",
  "diff": 96,
  "townHp": 280,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 13,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 6.76,
  "props": {
    "pathColor": "#6e4555",
    "pathStripe": "#5d3545",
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
        "prop": "alien-egg",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "purple-crystal",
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
        "prop": "alien-egg",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "purple-crystal",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
