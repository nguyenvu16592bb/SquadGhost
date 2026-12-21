/* Quái Area 82-2 (Cổng thành khổng lồ): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "82-2",
  "kinds": [
    "a82Grunt",
    "a82Brute"
  ],
  "boss": "a82Boss",
  "raidBoss": "a82Raid",
  "elites": [
    "a82Brute",
    "a82Grunt",
    "a82Brute"
  ],
  "stats": {
    "a82Grunt": {
      "name": "Khổng lồ cổng thành",
      "hp": 1422,
      "speed": 1.68,
      "dmg": 106,
      "townDmg": 9,
      "green": 368,
      "weight": 5,
      "variant": "Cổng thành khổng lồ",
      "accent": "#8a5a33"
    },
    "a82Brute": {
      "name": "Khổng lồ gác cổng",
      "hp": 2701,
      "speed": 1.31,
      "dmg": 118,
      "townDmg": 12,
      "green": 562,
      "weight": 3,
      "variant": "Cổng thành khổng lồ",
      "accent": "#8a5a33"
    },
    "a82Boss": {
      "name": "Boss Khổng Lồ Cổng Thành",
      "hp": 23720,
      "speed": 0.82,
      "dmg": 356,
      "townDmg": 34,
      "green": 6590,
      "weight": 0,
      "variant": "Cổng thành khổng lồ",
      "accent": "#8a5a33"
    },
    "a82Raid": {
      "name": "Boss Khổng Lồ Cổng Thành (Raid)",
      "hp": 29640,
      "speed": 0.88,
      "dmg": 386,
      "townDmg": 34,
      "green": 8680,
      "weight": 0,
      "variant": "Cổng thành khổng lồ",
      "accent": "#8a5a33"
    }
  }
};
