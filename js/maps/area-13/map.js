/* Map Area 13-1 — Mái nhà quái mắt: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-13/, model js/models/monsters/area-13/. */
export const MAP = {
  "id": "13-1",
  "num": 13,
  "name": "Mái nhà quái mắt",
  "theme": "eyeroof",
  "face": "👁️",
  "sky": [
    0.25,
    0.3,
    0.6
  ],
  "ground": "#4a4f6e",
  "diff": 13,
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
  "rewardMul": 1.78,
  "props": {
    "pathColor": "#5d647e",
    "pathStripe": "#4a4f6e",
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
        "prop": "neon-sign",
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
        "prop": "rooftop-unit",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "neon-sign",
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
