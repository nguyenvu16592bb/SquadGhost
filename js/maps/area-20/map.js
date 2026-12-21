/* Map Area 20-3 — Hang pha lê golem: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-20/, model js/models/monsters/area-20/. */
export const MAP = {
  "id": "20-3",
  "num": 20,
  "name": "Hang pha lê golem",
  "theme": "crystal",
  "face": "💎",
  "sky": [
    0.2,
    0.25,
    0.5
  ],
  "ground": "#3a3a5e",
  "diff": 20,
  "townHp": 140,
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
  "rewardMul": 2.2,
  "props": {
    "pathColor": "#4a4a70",
    "pathStripe": "#3a3a5e",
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
        "prop": "crystal",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "rock",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "pillar",
        "x": -8.6,
        "z": 4.5,
        "ry": 0
      },
      {
        "prop": "crystal",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "rock",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
