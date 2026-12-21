/* Map Area 106-2 — Mái nhà bão robot sứa. Quái js/monsters/area-106/, model js/models/monsters/area-106/. */
export const MAP = {
  "id": "106-2",
  "num": 106,
  "name": "Mái nhà bão robot sứa",
  "theme": "stormjelly",
  "face": "🪼",
  "sky": [
    0.25,
    0.35,
    0.6
  ],
  "ground": "#4a5064",
  "diff": 106,
  "townHp": 300,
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
  "rewardMul": 7.36,
  "props": {
    "pathColor": "#5d6478",
    "pathStripe": "#4a5064",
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
        "prop": "solar-panel",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "rooftop-unit",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "neon-sign",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "solar-panel",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "rooftop-unit",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
