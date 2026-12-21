/* Quái Area 33-1 (Hội chợ hề): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "33-1",
  "kinds": [
    "a33Grunt",
    "a33Brute"
  ],
  "boss": "a33Boss",
  "raidBoss": "a33Raid",
  "elites": [
    "a33Brute",
    "a33Grunt",
    "a33Brute"
  ],
  "stats": {
    "a33Grunt": {
      "name": "Hề hội chợ",
      "hp": 638,
      "speed": 1.77,
      "dmg": 57,
      "townDmg": 9,
      "green": 172,
      "weight": 5,
      "variant": "Hội chợ hề",
      "accent": "#ff4d6d"
    },
    "a33Brute": {
      "name": "Quái đu quay",
      "hp": 1212,
      "speed": 1.23,
      "dmg": 69,
      "townDmg": 12,
      "green": 268,
      "weight": 3,
      "variant": "Hội chợ hề",
      "accent": "#ff4d6d"
    },
    "a33Boss": {
      "name": "Boss Hề Chúa",
      "hp": 10980,
      "speed": 0.82,
      "dmg": 209,
      "townDmg": 34,
      "green": 3160,
      "weight": 0,
      "variant": "Hội chợ hề",
      "accent": "#ff4d6d"
    },
    "a33Raid": {
      "name": "Boss Hề Chúa (Raid)",
      "hp": 13960,
      "speed": 0.88,
      "dmg": 239,
      "townDmg": 34,
      "green": 4270,
      "weight": 0,
      "variant": "Hội chợ hề",
      "accent": "#ff4d6d"
    }
  }
};
