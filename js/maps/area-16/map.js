/* Map Area 16-1 — Trạm vũ trụ robot: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-16/, model js/models/monsters/area-16/. */
export const MAP = {
  "id": "16-1",
  "num": 16,
  "name": "Trạm vũ trụ robot",
  "theme": "space",
  "face": "🛸",
  "sky": [
    0.08,
    0.12,
    0.3
  ],
  "ground": "#3a4256",
  "diff": 16,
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
  "rewardMul": 1.96,
  "props": {
    "pathColor": "#4a5468",
    "pathStripe": "#3a4256",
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
        "prop": "space-portal",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "solar-panel",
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
        "prop": "space-portal",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "solar-panel",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
