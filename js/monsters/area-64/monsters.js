/* Quái Area 64-4 (Giàn khoan quái biển dài): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "64-4",
  "kinds": [
    "a64Grunt",
    "a64Brute"
  ],
  "boss": "a64Boss",
  "raidBoss": "a64Raid",
  "elites": [
    "a64Brute",
    "a64Grunt",
    "a64Brute"
  ],
  "stats": {
    "a64Grunt": {
      "name": "Quái biển dài",
      "hp": 1134,
      "speed": 1.86,
      "dmg": 88,
      "townDmg": 9,
      "green": 296,
      "weight": 5,
      "variant": "Giàn khoan quái biển dài",
      "accent": "#19d3ff"
    },
    "a64Brute": {
      "name": "Cua giàn khoan",
      "hp": 2154,
      "speed": 1.15,
      "dmg": 100,
      "townDmg": 12,
      "green": 454,
      "weight": 3,
      "variant": "Giàn khoan quái biển dài",
      "accent": "#19d3ff"
    },
    "a64Boss": {
      "name": "Boss Quái Biển Giàn Khoan",
      "hp": 19040,
      "speed": 0.82,
      "dmg": 302,
      "townDmg": 34,
      "green": 5330,
      "weight": 0,
      "variant": "Giàn khoan quái biển dài",
      "accent": "#19d3ff"
    },
    "a64Raid": {
      "name": "Boss Quái Biển Giàn Khoan (Raid)",
      "hp": 23880,
      "speed": 0.88,
      "dmg": 332,
      "townDmg": 34,
      "green": 7060,
      "weight": 0,
      "variant": "Giàn khoan quái biển dài",
      "accent": "#19d3ff"
    }
  }
};
