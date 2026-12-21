/* Quái Area 41-1 (Chùa sư tử đá): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "41-1",
  "kinds": [
    "a41Grunt",
    "a41Brute"
  ],
  "boss": "a41Boss",
  "raidBoss": "a41Raid",
  "elites": [
    "a41Brute",
    "a41Grunt",
    "a41Brute"
  ],
  "stats": {
    "a41Grunt": {
      "name": "Sư tử đá chùa",
      "hp": 766,
      "speed": 1.59,
      "dmg": 65,
      "townDmg": 9,
      "green": 204,
      "weight": 5,
      "variant": "Chùa sư tử đá",
      "accent": "#e04a3a"
    },
    "a41Brute": {
      "name": "Quái sân chùa",
      "hp": 1455,
      "speed": 1.23,
      "dmg": 77,
      "townDmg": 12,
      "green": 316,
      "weight": 3,
      "variant": "Chùa sư tử đá",
      "accent": "#e04a3a"
    },
    "a41Boss": {
      "name": "Boss Sư Tử Đá Chúa",
      "hp": 13060,
      "speed": 0.82,
      "dmg": 233,
      "townDmg": 34,
      "green": 3720,
      "weight": 0,
      "variant": "Chùa sư tử đá",
      "accent": "#e04a3a"
    },
    "a41Raid": {
      "name": "Boss Sư Tử Đá Chúa (Raid)",
      "hp": 16520,
      "speed": 0.88,
      "dmg": 263,
      "townDmg": 34,
      "green": 4990,
      "weight": 0,
      "variant": "Chùa sư tử đá",
      "accent": "#e04a3a"
    }
  }
};
