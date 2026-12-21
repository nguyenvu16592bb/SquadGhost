/* Quái Area 52-4 (Đập nước quái): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "52-4",
  "kinds": [
    "a52Grunt",
    "a52Brute"
  ],
  "boss": "a52Boss",
  "raidBoss": "a52Raid",
  "elites": [
    "a52Brute",
    "a52Grunt",
    "a52Brute"
  ],
  "stats": {
    "a52Grunt": {
      "name": "Quái đập nước",
      "hp": 942,
      "speed": 1.68,
      "dmg": 76,
      "townDmg": 9,
      "green": 248,
      "weight": 5,
      "variant": "Đập nước quái",
      "accent": "#19d3ff"
    },
    "a52Brute": {
      "name": "Cá quái",
      "hp": 1789,
      "speed": 1.15,
      "dmg": 88,
      "townDmg": 12,
      "green": 382,
      "weight": 3,
      "variant": "Đập nước quái",
      "accent": "#19d3ff"
    },
    "a52Boss": {
      "name": "Boss Quái Đập Chúa",
      "hp": 15920,
      "speed": 0.82,
      "dmg": 266,
      "townDmg": 34,
      "green": 4490,
      "weight": 0,
      "variant": "Đập nước quái",
      "accent": "#19d3ff"
    },
    "a52Raid": {
      "name": "Boss Quái Đập Chúa (Raid)",
      "hp": 20040,
      "speed": 0.88,
      "dmg": 296,
      "townDmg": 34,
      "green": 5980,
      "weight": 0,
      "variant": "Đập nước quái",
      "accent": "#19d3ff"
    }
  }
};
