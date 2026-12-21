/* Map Area 65-1 — Đền cổ golem đá: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-65/, model js/models/monsters/area-65/. */
export const MAP = {
  "id": "65-1",
  "num": 65,
  "name": "Đền cổ golem đá",
  "theme": "ancienttemple",
  "face": "🛕",
  "sky": [
    0.6,
    0.8,
    0.9
  ],
  "ground": "#8a9a7a",
  "diff": 65,
  "townHp": 220,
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
  "rewardMul": 4.9,
  "props": {
    "pathColor": "#c9c2a8",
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
        "prop": "jungle-temple",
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
        "prop": "jungle-temple",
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
