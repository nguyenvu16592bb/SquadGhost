/* Map Area 76-4 — Lâu đài đêm khổng lồ: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-76/, model js/models/monsters/area-76/. */
export const MAP = {
  "id": "76-4",
  "num": 76,
  "name": "Lâu đài đêm khổng lồ",
  "theme": "giantcastle",
  "face": "🏰",
  "sky": [
    0.15,
    0.22,
    0.42
  ],
  "ground": "#5d6e62",
  "diff": 76,
  "townHp": 240,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 11,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 5.56,
  "props": {
    "pathColor": "#6e7f72",
    "pathStripe": "#5d6e62",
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
        "prop": "castle-wall",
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
        "prop": "lamp",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "castle-wall",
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
