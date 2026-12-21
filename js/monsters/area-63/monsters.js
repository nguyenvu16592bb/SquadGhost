/* Quái Area 63-3 (Ga metro khủng long): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "63-3",
  "kinds": [
    "a63Grunt",
    "a63Brute"
  ],
  "boss": "a63Boss",
  "raidBoss": "a63Raid",
  "elites": [
    "a63Brute",
    "a63Grunt",
    "a63Brute"
  ],
  "stats": {
    "a63Grunt": {
      "name": "Khủng long metro",
      "hp": 1118,
      "speed": 1.77,
      "dmg": 87,
      "townDmg": 9,
      "green": 292,
      "weight": 5,
      "variant": "Ga metro khủng long",
      "accent": "#e04a3a"
    },
    "a63Brute": {
      "name": "Thằn lằn ga",
      "hp": 2124,
      "speed": 1.39,
      "dmg": 99,
      "townDmg": 12,
      "green": 448,
      "weight": 3,
      "variant": "Ga metro khủng long",
      "accent": "#e04a3a"
    },
    "a63Boss": {
      "name": "Boss Khủng Long Ga Metro",
      "hp": 18780,
      "speed": 0.82,
      "dmg": 299,
      "townDmg": 34,
      "green": 5260,
      "weight": 0,
      "variant": "Ga metro khủng long",
      "accent": "#e04a3a"
    },
    "a63Raid": {
      "name": "Boss Khủng Long Ga Metro (Raid)",
      "hp": 23560,
      "speed": 0.88,
      "dmg": 329,
      "townDmg": 34,
      "green": 6970,
      "weight": 0,
      "variant": "Ga metro khủng long",
      "accent": "#e04a3a"
    }
  }
};
