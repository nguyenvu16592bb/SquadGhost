/* Quái Area 56-4 (Đầm lầy quái): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "56-4",
  "kinds": [
    "a56Grunt",
    "a56Brute"
  ],
  "boss": "a56Boss",
  "raidBoss": "a56Raid",
  "elites": [
    "a56Brute",
    "a56Grunt",
    "a56Brute"
  ],
  "stats": {
    "a56Grunt": {
      "name": "Quái đầm lầy",
      "hp": 1006,
      "speed": 1.59,
      "dmg": 80,
      "townDmg": 9,
      "green": 264,
      "weight": 5,
      "variant": "Đầm lầy quái",
      "accent": "#37e08a"
    },
    "a56Brute": {
      "name": "Ếch quái",
      "hp": 1911,
      "speed": 1.15,
      "dmg": 92,
      "townDmg": 12,
      "green": 406,
      "weight": 3,
      "variant": "Đầm lầy quái",
      "accent": "#37e08a"
    },
    "a56Boss": {
      "name": "Boss Quái Đầm Chúa",
      "hp": 16960,
      "speed": 0.82,
      "dmg": 278,
      "townDmg": 34,
      "green": 4770,
      "weight": 0,
      "variant": "Đầm lầy quái",
      "accent": "#37e08a"
    },
    "a56Raid": {
      "name": "Boss Quái Đầm Chúa (Raid)",
      "hp": 21320,
      "speed": 0.88,
      "dmg": 308,
      "townDmg": 34,
      "green": 6340,
      "weight": 0,
      "variant": "Đầm lầy quái",
      "accent": "#37e08a"
    }
  }
};
