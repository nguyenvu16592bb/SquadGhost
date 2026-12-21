/* Quái Area 61-1 (Nhà kính cây ăn thịt): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "61-1",
  "kinds": [
    "a61Grunt",
    "a61Brute"
  ],
  "boss": "a61Boss",
  "raidBoss": "a61Raid",
  "elites": [
    "a61Brute",
    "a61Grunt",
    "a61Brute"
  ],
  "stats": {
    "a61Grunt": {
      "name": "Cây ăn thịt",
      "hp": 1086,
      "speed": 1.59,
      "dmg": 85,
      "townDmg": 9,
      "green": 284,
      "weight": 5,
      "variant": "Nhà kính cây ăn thịt",
      "accent": "#c77dff"
    },
    "a61Brute": {
      "name": "Quái lá độc",
      "hp": 2063,
      "speed": 1.23,
      "dmg": 97,
      "townDmg": 12,
      "green": 436,
      "weight": 3,
      "variant": "Nhà kính cây ăn thịt",
      "accent": "#c77dff"
    },
    "a61Boss": {
      "name": "Boss Cây Chúa Nhà Kính",
      "hp": 18260,
      "speed": 0.82,
      "dmg": 293,
      "townDmg": 34,
      "green": 5120,
      "weight": 0,
      "variant": "Nhà kính cây ăn thịt",
      "accent": "#c77dff"
    },
    "a61Raid": {
      "name": "Boss Cây Chúa Nhà Kính (Raid)",
      "hp": 22920,
      "speed": 0.88,
      "dmg": 323,
      "townDmg": 34,
      "green": 6790,
      "weight": 0,
      "variant": "Nhà kính cây ăn thịt",
      "accent": "#c77dff"
    }
  }
};
