/* Quái Area 26-2 (Lâu đài khổng lồ): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "26-2",
  "kinds": [
    "a26Grunt",
    "a26Brute"
  ],
  "boss": "a26Boss",
  "raidBoss": "a26Raid",
  "elites": [
    "a26Brute",
    "a26Grunt",
    "a26Brute"
  ],
  "stats": {
    "a26Grunt": {
      "name": "Khổng lồ lâu đài",
      "hp": 526,
      "speed": 1.59,
      "dmg": 50,
      "townDmg": 9,
      "green": 144,
      "weight": 5,
      "variant": "Lâu đài khổng lồ",
      "accent": "#c9a86a"
    },
    "a26Brute": {
      "name": "Lính đá",
      "hp": 999,
      "speed": 1.31,
      "dmg": 62,
      "townDmg": 12,
      "green": 226,
      "weight": 3,
      "variant": "Lâu đài khổng lồ",
      "accent": "#c9a86a"
    },
    "a26Boss": {
      "name": "Boss Khổng Lồ Lâu Đài",
      "hp": 9160,
      "speed": 0.82,
      "dmg": 188,
      "townDmg": 34,
      "green": 2670,
      "weight": 0,
      "variant": "Lâu đài khổng lồ",
      "accent": "#c9a86a"
    },
    "a26Raid": {
      "name": "Boss Khổng Lồ Lâu Đài (Raid)",
      "hp": 11720,
      "speed": 0.88,
      "dmg": 218,
      "townDmg": 34,
      "green": 3640,
      "weight": 0,
      "variant": "Lâu đài khổng lồ",
      "accent": "#c9a86a"
    }
  }
};
