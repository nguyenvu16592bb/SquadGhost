/* Quái Area 28-4 (Cống xanh): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "28-4",
  "kinds": [
    "a28Grunt",
    "a28Brute"
  ],
  "boss": "a28Boss",
  "raidBoss": "a28Raid",
  "elites": [
    "a28Brute",
    "a28Grunt",
    "a28Brute"
  ],
  "stats": {
    "a28Grunt": {
      "name": "Chuột cống",
      "hp": 558,
      "speed": 1.77,
      "dmg": 52,
      "townDmg": 9,
      "green": 152,
      "weight": 5,
      "variant": "Cống xanh",
      "accent": "#37c978"
    },
    "a28Brute": {
      "name": "Quái nước thải",
      "hp": 1060,
      "speed": 1.15,
      "dmg": 64,
      "townDmg": 12,
      "green": 238,
      "weight": 3,
      "variant": "Cống xanh",
      "accent": "#37c978"
    },
    "a28Boss": {
      "name": "Boss Chuột Chúa",
      "hp": 9680,
      "speed": 0.82,
      "dmg": 194,
      "townDmg": 34,
      "green": 2810,
      "weight": 0,
      "variant": "Cống xanh",
      "accent": "#37c978"
    },
    "a28Raid": {
      "name": "Boss Chuột Chúa (Raid)",
      "hp": 12360,
      "speed": 0.88,
      "dmg": 224,
      "townDmg": 34,
      "green": 3820,
      "weight": 0,
      "variant": "Cống xanh",
      "accent": "#37c978"
    }
  }
};
