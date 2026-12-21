/* Quái Area 76-4 (Lâu đài đêm khổng lồ): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "76-4",
  "kinds": [
    "a76Grunt",
    "a76Brute"
  ],
  "boss": "a76Boss",
  "raidBoss": "a76Raid",
  "elites": [
    "a76Brute",
    "a76Grunt",
    "a76Brute"
  ],
  "stats": {
    "a76Grunt": {
      "name": "Khổng lồ lâu đài đêm",
      "hp": 1326,
      "speed": 1.59,
      "dmg": 100,
      "townDmg": 9,
      "green": 344,
      "weight": 5,
      "variant": "Lâu đài đêm khổng lồ",
      "accent": "#5d6e8a"
    },
    "a76Brute": {
      "name": "Quái tường thành",
      "hp": 2519,
      "speed": 1.15,
      "dmg": 112,
      "townDmg": 12,
      "green": 526,
      "weight": 3,
      "variant": "Lâu đài đêm khổng lồ",
      "accent": "#5d6e8a"
    },
    "a76Boss": {
      "name": "Boss Khổng Lồ Lâu Đài Đêm",
      "hp": 22160,
      "speed": 0.82,
      "dmg": 338,
      "townDmg": 34,
      "green": 6170,
      "weight": 0,
      "variant": "Lâu đài đêm khổng lồ",
      "accent": "#5d6e8a"
    },
    "a76Raid": {
      "name": "Boss Khổng Lồ Lâu Đài Đêm (Raid)",
      "hp": 27720,
      "speed": 0.88,
      "dmg": 368,
      "townDmg": 34,
      "green": 8140,
      "weight": 0,
      "variant": "Lâu đài đêm khổng lồ",
      "accent": "#5d6e8a"
    }
  }
};
