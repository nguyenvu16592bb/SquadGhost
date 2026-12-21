/* Quái Area 77-1 (Tường thành khổng lồ giáp cơ): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "77-1",
  "kinds": [
    "a77Grunt",
    "a77Brute"
  ],
  "boss": "a77Boss",
  "raidBoss": "a77Raid",
  "elites": [
    "a77Brute",
    "a77Grunt",
    "a77Brute"
  ],
  "stats": {
    "a77Grunt": {
      "name": "Khổng lồ giáp cơ",
      "hp": 1342,
      "speed": 1.68,
      "dmg": 101,
      "townDmg": 9,
      "green": 348,
      "weight": 5,
      "variant": "Tường thành khổng lồ giáp cơ",
      "accent": "#e0a52a"
    },
    "a77Brute": {
      "name": "Khổng lồ vệ thành",
      "hp": 2549,
      "speed": 1.23,
      "dmg": 113,
      "townDmg": 12,
      "green": 532,
      "weight": 3,
      "variant": "Tường thành khổng lồ giáp cơ",
      "accent": "#e0a52a"
    },
    "a77Boss": {
      "name": "Boss Khổng Lồ Giáp Cơ",
      "hp": 22420,
      "speed": 0.82,
      "dmg": 341,
      "townDmg": 34,
      "green": 6240,
      "weight": 0,
      "variant": "Tường thành khổng lồ giáp cơ",
      "accent": "#e0a52a"
    },
    "a77Raid": {
      "name": "Boss Khổng Lồ Giáp Cơ (Raid)",
      "hp": 28040,
      "speed": 0.88,
      "dmg": 371,
      "townDmg": 34,
      "green": 8230,
      "weight": 0,
      "variant": "Tường thành khổng lồ giáp cơ",
      "accent": "#e0a52a"
    }
  }
};
