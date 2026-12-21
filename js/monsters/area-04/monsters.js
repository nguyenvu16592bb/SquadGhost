/* Quái Area 4-2 (Chùa hoa anh đào): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "4-2",
  "kinds": [
    "a04Grunt",
    "a04Brute"
  ],
  "boss": "a04Boss",
  "raidBoss": "a04Raid",
  "elites": [
    "a04Brute",
    "a04Grunt",
    "a04Brute"
  ],
  "stats": {
    "a04Grunt": {
      "name": "Sư tử đá",
      "hp": 174,
      "speed": 1.86,
      "dmg": 28,
      "townDmg": 9,
      "green": 56,
      "weight": 5,
      "variant": "Chùa hoa anh đào",
      "accent": "#ff9ec4"
    },
    "a04Brute": {
      "name": "Quái sân chùa",
      "hp": 330,
      "speed": 1.15,
      "dmg": 40,
      "townDmg": 12,
      "green": 94,
      "weight": 3,
      "variant": "Chùa hoa anh đào",
      "accent": "#ff9ec4"
    },
    "a04Boss": {
      "name": "Boss Hộ Pháp Chùa",
      "hp": 3440,
      "speed": 0.82,
      "dmg": 122,
      "townDmg": 34,
      "green": 1130,
      "weight": 0,
      "variant": "Chùa hoa anh đào",
      "accent": "#ff9ec4"
    },
    "a04Raid": {
      "name": "Boss Hộ Pháp Chùa (Raid)",
      "hp": 4680,
      "speed": 0.88,
      "dmg": 152,
      "townDmg": 34,
      "green": 1660,
      "weight": 0,
      "variant": "Chùa hoa anh đào",
      "accent": "#ff9ec4"
    }
  }
};
