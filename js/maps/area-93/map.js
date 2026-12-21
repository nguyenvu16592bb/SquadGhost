/* Map Area 93-1 — Sân thượng neon robot nhện mắt. Quái js/monsters/area-93/, model js/models/monsters/area-93/. */
export const MAP = {
  "id": "93-1",
  "num": 93,
  "name": "Sân thượng neon robot nhện mắt",
  "theme": "neonrobotspider",
  "face": "👁️",
  "sky": [
    0.28,
    0.32,
    0.62
  ],
  "ground": "#4a4f6e",
  "diff": 93,
  "townHp": 280,
  "spawn": {
    "xMin": -8.5,
    "xMax": 8.5,
    "z": -12.5,
    "bossX": 0
  },
  "waveLayout": {
    "maxWave": 5,
    "campaignBase": 12,
    "campaignPerWave": 3,
    "skirmishBase": 6,
    "skirmishPerWave": 2
  },
  "rewardMul": 6.58,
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
        "prop": "rooftop-unit",
        "x": 8.6,
        "z": -6.5,
        "ry": -14
      },
      {
        "prop": "solar-panel",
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
        "prop": "rooftop-unit",
        "x": 0,
        "z": -10.5,
        "ry": 0
      }
    ]
  }
};
