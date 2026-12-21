/* Quái Area 1-1 (Phố neon hành tây): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "1-1",
  "kinds": [
    "a01Grunt",
    "a01Brute"
  ],
  "boss": "a01Boss",
  "raidBoss": "a01Raid",
  "elites": [
    "a01Brute",
    "a01Grunt",
    "a01Brute"
  ],
  "stats": {
    "a01Grunt": {
      "name": "Quái hành tây",
      "hp": 126,
      "speed": 1.59,
      "dmg": 25,
      "townDmg": 9,
      "green": 44,
      "weight": 5,
      "variant": "Phố neon hành tây",
      "accent": "#ff4d9d"
    },
    "a01Brute": {
      "name": "Chó mắt đỏ",
      "hp": 239,
      "speed": 1.23,
      "dmg": 37,
      "townDmg": 12,
      "green": 76,
      "weight": 3,
      "variant": "Phố neon hành tây",
      "accent": "#ff4d9d"
    },
    "a01Boss": {
      "name": "Boss Hành Tây Khổng Lồ",
      "hp": 2660,
      "speed": 0.82,
      "dmg": 113,
      "townDmg": 34,
      "green": 920,
      "weight": 0,
      "variant": "Phố neon hành tây",
      "accent": "#ff4d9d"
    },
    "a01Raid": {
      "name": "Boss Hành Tây Khổng Lồ (Raid)",
      "hp": 3720,
      "speed": 0.88,
      "dmg": 143,
      "townDmg": 34,
      "green": 1390,
      "weight": 0,
      "variant": "Phố neon hành tây",
      "accent": "#ff4d9d"
    }
  }
};
