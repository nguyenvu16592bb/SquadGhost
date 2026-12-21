/* Quái Area 58-2 (Rừng nấm độc): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "58-2",
  "kinds": [
    "a58Grunt",
    "a58Brute"
  ],
  "boss": "a58Boss",
  "raidBoss": "a58Raid",
  "elites": [
    "a58Brute",
    "a58Grunt",
    "a58Brute"
  ],
  "stats": {
    "a58Grunt": {
      "name": "Quái nấm độc",
      "hp": 1038,
      "speed": 1.77,
      "dmg": 82,
      "townDmg": 9,
      "green": 272,
      "weight": 5,
      "variant": "Rừng nấm độc",
      "accent": "#c77dff"
    },
    "a58Brute": {
      "name": "Bào tử quái",
      "hp": 1972,
      "speed": 1.31,
      "dmg": 94,
      "townDmg": 12,
      "green": 418,
      "weight": 3,
      "variant": "Rừng nấm độc",
      "accent": "#c77dff"
    },
    "a58Boss": {
      "name": "Boss Nấm Chúa",
      "hp": 17480,
      "speed": 0.82,
      "dmg": 284,
      "townDmg": 34,
      "green": 4910,
      "weight": 0,
      "variant": "Rừng nấm độc",
      "accent": "#c77dff"
    },
    "a58Raid": {
      "name": "Boss Nấm Chúa (Raid)",
      "hp": 21960,
      "speed": 0.88,
      "dmg": 314,
      "townDmg": 34,
      "green": 6520,
      "weight": 0,
      "variant": "Rừng nấm độc",
      "accent": "#c77dff"
    }
  }
};
