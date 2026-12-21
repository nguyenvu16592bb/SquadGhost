/* Quái Area 5-3 (Nhà máy robot): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "5-3",
  "kinds": [
    "a05Grunt",
    "a05Brute"
  ],
  "boss": "a05Boss",
  "raidBoss": "a05Raid",
  "elites": [
    "a05Brute",
    "a05Grunt",
    "a05Brute"
  ],
  "stats": {
    "a05Grunt": {
      "name": "Robot công nhân",
      "hp": 190,
      "speed": 1.5,
      "dmg": 29,
      "townDmg": 9,
      "green": 60,
      "weight": 5,
      "variant": "Nhà máy robot",
      "accent": "#e07b2a"
    },
    "a05Brute": {
      "name": "Robot bánh xích",
      "hp": 361,
      "speed": 1.23,
      "dmg": 41,
      "townDmg": 12,
      "green": 100,
      "weight": 3,
      "variant": "Nhà máy robot",
      "accent": "#e07b2a"
    },
    "a05Boss": {
      "name": "Boss Robot Nhà Máy",
      "hp": 3700,
      "speed": 0.82,
      "dmg": 125,
      "townDmg": 34,
      "green": 1200,
      "weight": 0,
      "variant": "Nhà máy robot",
      "accent": "#e07b2a"
    },
    "a05Raid": {
      "name": "Boss Robot Nhà Máy (Raid)",
      "hp": 5000,
      "speed": 0.88,
      "dmg": 155,
      "townDmg": 34,
      "green": 1750,
      "weight": 0,
      "variant": "Nhà máy robot",
      "accent": "#e07b2a"
    }
  }
};
