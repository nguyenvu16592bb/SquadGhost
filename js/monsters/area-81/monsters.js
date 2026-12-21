/* Quái Area 81-1 (Nông trại gorilla cầm đá): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "81-1",
  "kinds": [
    "a81Grunt",
    "a81Brute"
  ],
  "boss": "a81Boss",
  "raidBoss": "a81Raid",
  "elites": [
    "a81Brute",
    "a81Grunt",
    "a81Brute"
  ],
  "stats": {
    "a81Grunt": {
      "name": "Gorilla nông trại",
      "hp": 1406,
      "speed": 1.59,
      "dmg": 105,
      "townDmg": 9,
      "green": 364,
      "weight": 5,
      "variant": "Nông trại gorilla cầm đá",
      "accent": "#8a5a33"
    },
    "a81Brute": {
      "name": "Quái đồng cỏ",
      "hp": 2671,
      "speed": 1.23,
      "dmg": 117,
      "townDmg": 12,
      "green": 556,
      "weight": 3,
      "variant": "Nông trại gorilla cầm đá",
      "accent": "#8a5a33"
    },
    "a81Boss": {
      "name": "Boss Gorilla Cầm Đá",
      "hp": 23460,
      "speed": 0.82,
      "dmg": 353,
      "townDmg": 34,
      "green": 6520,
      "weight": 0,
      "variant": "Nông trại gorilla cầm đá",
      "accent": "#8a5a33"
    },
    "a81Raid": {
      "name": "Boss Gorilla Cầm Đá (Raid)",
      "hp": 29320,
      "speed": 0.88,
      "dmg": 383,
      "townDmg": 34,
      "green": 8590,
      "weight": 0,
      "variant": "Nông trại gorilla cầm đá",
      "accent": "#8a5a33"
    }
  }
};
