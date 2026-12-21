/* Map Area 91-3 — Cảng tàu cá mập. Quái js/monsters/area-91/, model js/models/monsters/area-91/. */
export const MAP = {
  "id": "91-3",
  "num": 91,
  "name": "Cảng tàu cá mập",
  "theme": "sharkport",
  "face": "🦈",
  "sky": [
    0.6,
    0.82,
    0.97
  ],
  "ground": "#6a7a8a",
  "diff": 91,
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
  "rewardMul": 6.46,
  "props": {
    "pathColor": "#7d8a99",
    "pathStripe": "#6a7a8a",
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
        "prop": "crane",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "container",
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
        "prop": "crane",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "container",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
