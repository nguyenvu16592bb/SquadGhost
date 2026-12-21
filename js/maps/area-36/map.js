/* Map Area 36-4 — Căn cứ quân sự: theme/props/spawn/Town HP/wave riêng. Quái js/monsters/area-36/, model js/models/monsters/area-36/. */
export const MAP = {
  "id": "36-4",
  "num": 36,
  "name": "Căn cứ quân sự",
  "theme": "military",
  "face": "🪖",
  "sky": [
    0.6,
    0.78,
    0.95
  ],
  "ground": "#8a927e",
  "diff": 36,
  "townHp": 160,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 8,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 3.16,
  "props": {
    "pathColor": "#9aa38e",
    "pathStripe": "#8a927e",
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
        "prop": "barrier",
        "x": -8.6,
        "z": -6.5,
        "ry": 14
      },
      {
        "prop": "sandbags",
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
        "prop": "barrier",
        "x": 8.6,
        "z": 4.5,
        "ry": -18
      },
      {
        "prop": "sandbags",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
