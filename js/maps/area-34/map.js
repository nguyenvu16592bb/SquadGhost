/* Map Area 34-2 — Cầu quái biển: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-34/, model js/models/monsters/area-34/. */
export const MAP = {
  "id": "34-2",
  "num": 34,
  "name": "Cầu quái biển",
  "theme": "bridge",
  "face": "🌉",
  "sky": [
    0.55,
    0.75,
    0.95
  ],
  "ground": "#6a7a8a",
  "diff": 34,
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
  "rewardMul": 3.04,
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
        "prop": "pillar",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "barrier",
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
        "prop": "pillar",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "barrier",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
