/* Map Area 71-3 — Kho hàng mech giáp: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-71/, model js/models/monsters/area-71/. */
export const MAP = {
  "id": "71-3",
  "num": 71,
  "name": "Kho hàng mech giáp",
  "theme": "mechwarehouse",
  "face": "🦾",
  "sky": [
    0.55,
    0.72,
    0.92
  ],
  "ground": "#6e727c",
  "diff": 71,
  "townHp": 240,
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
  "rewardMul": 5.26,
  "props": {
    "pathColor": "#7f848e",
    "pathStripe": "#6e727c",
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
        "prop": "container",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "crate",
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
        "prop": "container",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "crate",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
