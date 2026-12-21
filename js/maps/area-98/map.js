/* Map Area 98-2 — Sàn cảng trên mây rồng cơ khí. Quái js/monsters/area-98/, model js/models/monsters/area-98/. */
export const MAP = {
  "id": "98-2",
  "num": 98,
  "name": "Sàn cảng trên mây rồng cơ khí",
  "theme": "skydragon",
  "face": "🐲",
  "sky": [
    0.65,
    0.82,
    0.98
  ],
  "ground": "#8a94a8",
  "diff": 98,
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
  "rewardMul": 6.88,
  "props": {
    "pathColor": "#a9b2c2",
    "pathStripe": "#8a94a8",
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
        "prop": "barrier",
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
