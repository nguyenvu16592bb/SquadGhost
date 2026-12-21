/* Quái Area 27-3 (Cao tốc quái): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "27-3",
  "kinds": [
    "a27Grunt",
    "a27Brute"
  ],
  "boss": "a27Boss",
  "raidBoss": "a27Raid",
  "elites": [
    "a27Brute",
    "a27Grunt",
    "a27Brute"
  ],
  "stats": {
    "a27Grunt": {
      "name": "Quái cao tốc",
      "hp": 542,
      "speed": 1.68,
      "dmg": 51,
      "townDmg": 9,
      "green": 148,
      "weight": 5,
      "variant": "Cao tốc quái",
      "accent": "#e04a3a"
    },
    "a27Brute": {
      "name": "Chó cao tốc",
      "hp": 1029,
      "speed": 1.39,
      "dmg": 63,
      "townDmg": 12,
      "green": 232,
      "weight": 3,
      "variant": "Cao tốc quái",
      "accent": "#e04a3a"
    },
    "a27Boss": {
      "name": "Boss Quái Xe Tải",
      "hp": 9420,
      "speed": 0.82,
      "dmg": 191,
      "townDmg": 34,
      "green": 2740,
      "weight": 0,
      "variant": "Cao tốc quái",
      "accent": "#e04a3a"
    },
    "a27Raid": {
      "name": "Boss Quái Xe Tải (Raid)",
      "hp": 12040,
      "speed": 0.88,
      "dmg": 221,
      "townDmg": 34,
      "green": 3730,
      "weight": 0,
      "variant": "Cao tốc quái",
      "accent": "#e04a3a"
    }
  }
};
