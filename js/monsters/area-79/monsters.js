/* Quái Area 79-3 (Làng cháy khổng lồ đỏ): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "79-3",
  "kinds": [
    "a79Grunt",
    "a79Brute"
  ],
  "boss": "a79Boss",
  "raidBoss": "a79Raid",
  "elites": [
    "a79Brute",
    "a79Grunt",
    "a79Brute"
  ],
  "stats": {
    "a79Grunt": {
      "name": "Khổng lồ đỏ",
      "hp": 1374,
      "speed": 1.86,
      "dmg": 103,
      "townDmg": 9,
      "green": 356,
      "weight": 5,
      "variant": "Làng cháy khổng lồ đỏ",
      "accent": "#ff3b30"
    },
    "a79Brute": {
      "name": "Quái làng cháy",
      "hp": 2610,
      "speed": 1.39,
      "dmg": 115,
      "townDmg": 12,
      "green": 544,
      "weight": 3,
      "variant": "Làng cháy khổng lồ đỏ",
      "accent": "#ff3b30"
    },
    "a79Boss": {
      "name": "Boss Khổng Lồ Đỏ",
      "hp": 22940,
      "speed": 0.82,
      "dmg": 347,
      "townDmg": 34,
      "green": 6380,
      "weight": 0,
      "variant": "Làng cháy khổng lồ đỏ",
      "accent": "#ff3b30"
    },
    "a79Raid": {
      "name": "Boss Khổng Lồ Đỏ (Raid)",
      "hp": 28680,
      "speed": 0.88,
      "dmg": 377,
      "townDmg": 34,
      "green": 8410,
      "weight": 0,
      "variant": "Làng cháy khổng lồ đỏ",
      "accent": "#ff3b30"
    }
  }
};
