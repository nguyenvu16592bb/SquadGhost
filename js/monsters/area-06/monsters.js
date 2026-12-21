/* Quái Area 6-3 (Sa mạc golem đá): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "6-3",
  "kinds": [
    "a06Grunt",
    "a06Brute"
  ],
  "boss": "a06Boss",
  "raidBoss": "a06Raid",
  "elites": [
    "a06Brute",
    "a06Grunt",
    "a06Brute"
  ],
  "stats": {
    "a06Grunt": {
      "name": "Golem cát",
      "hp": 206,
      "speed": 1.59,
      "dmg": 30,
      "townDmg": 9,
      "green": 64,
      "weight": 5,
      "variant": "Sa mạc golem đá",
      "accent": "#e07b2a"
    },
    "a06Brute": {
      "name": "Bọ cạp sa mạc",
      "hp": 391,
      "speed": 1.31,
      "dmg": 42,
      "townDmg": 12,
      "green": 106,
      "weight": 3,
      "variant": "Sa mạc golem đá",
      "accent": "#e07b2a"
    },
    "a06Boss": {
      "name": "Boss Golem Cổ Thành",
      "hp": 3960,
      "speed": 0.82,
      "dmg": 128,
      "townDmg": 34,
      "green": 1270,
      "weight": 0,
      "variant": "Sa mạc golem đá",
      "accent": "#e07b2a"
    },
    "a06Raid": {
      "name": "Boss Golem Cổ Thành (Raid)",
      "hp": 5320,
      "speed": 0.88,
      "dmg": 158,
      "townDmg": 34,
      "green": 1840,
      "weight": 0,
      "variant": "Sa mạc golem đá",
      "accent": "#e07b2a"
    }
  }
};
