/* Quái Area 23-3 (Nhà máy độc): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "23-3",
  "kinds": [
    "a23Grunt",
    "a23Brute"
  ],
  "boss": "a23Boss",
  "raidBoss": "a23Raid",
  "elites": [
    "a23Brute",
    "a23Grunt",
    "a23Brute"
  ],
  "stats": {
    "a23Grunt": {
      "name": "Quái độc xanh",
      "hp": 478,
      "speed": 1.77,
      "dmg": 47,
      "townDmg": 9,
      "green": 132,
      "weight": 5,
      "variant": "Nhà máy độc",
      "accent": "#37e08a"
    },
    "a23Brute": {
      "name": "Blob axit",
      "hp": 908,
      "speed": 1.39,
      "dmg": 59,
      "townDmg": 12,
      "green": 208,
      "weight": 3,
      "variant": "Nhà máy độc",
      "accent": "#37e08a"
    },
    "a23Boss": {
      "name": "Boss Quái Độc Chúa",
      "hp": 8380,
      "speed": 0.82,
      "dmg": 179,
      "townDmg": 34,
      "green": 2460,
      "weight": 0,
      "variant": "Nhà máy độc",
      "accent": "#37e08a"
    },
    "a23Raid": {
      "name": "Boss Quái Độc Chúa (Raid)",
      "hp": 10760,
      "speed": 0.88,
      "dmg": 209,
      "townDmg": 34,
      "green": 3370,
      "weight": 0,
      "variant": "Nhà máy độc",
      "accent": "#37e08a"
    }
  }
};
