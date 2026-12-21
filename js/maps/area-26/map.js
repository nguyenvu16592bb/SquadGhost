/* Map Area 26-2 — Lâu đài khổng lồ: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-26/, model js/models/monsters/area-26/. */
export const MAP = {
  "id": "26-2",
  "num": 26,
  "name": "Lâu đài khổng lồ",
  "theme": "castle2",
  "face": "🏰",
  "sky": [
    0.6,
    0.75,
    0.95
  ],
  "ground": "#8a9a7a",
  "diff": 26,
  "townHp": 140,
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
  "rewardMul": 2.56,
  "props": {
    "pathColor": "#c9c2b2",
    "pathStripe": "#8a9a7a",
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
        "prop": "cannon",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "pillar",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "house",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "cannon",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "pillar",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
