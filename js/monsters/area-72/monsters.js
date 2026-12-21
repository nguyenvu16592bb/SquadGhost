/* Quái Area 72-4 (Tổ alien nhện trứng): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "72-4",
  "kinds": [
    "a72Grunt",
    "a72Brute"
  ],
  "boss": "a72Boss",
  "raidBoss": "a72Raid",
  "elites": [
    "a72Brute",
    "a72Grunt",
    "a72Brute"
  ],
  "stats": {
    "a72Grunt": {
      "name": "Nhện alien",
      "hp": 1262,
      "speed": 1.68,
      "dmg": 96,
      "townDmg": 9,
      "green": 328,
      "weight": 5,
      "variant": "Tổ alien nhện trứng",
      "accent": "#ff4d6d"
    },
    "a72Brute": {
      "name": "Quái trứng alien",
      "hp": 2397,
      "speed": 1.15,
      "dmg": 108,
      "townDmg": 12,
      "green": 502,
      "weight": 3,
      "variant": "Tổ alien nhện trứng",
      "accent": "#ff4d6d"
    },
    "a72Boss": {
      "name": "BOSS NHỆN TỔ ALIEN",
      "hp": 21120,
      "speed": 0.82,
      "dmg": 326,
      "townDmg": 34,
      "green": 5890,
      "weight": 0,
      "variant": "Tổ alien nhện trứng",
      "accent": "#ff4d6d"
    },
    "a72Raid": {
      "name": "BOSS NHỆN TỔ ALIEN (Raid)",
      "hp": 26440,
      "speed": 0.88,
      "dmg": 356,
      "townDmg": 34,
      "green": 7780,
      "weight": 0,
      "variant": "Tổ alien nhện trứng",
      "accent": "#ff4d6d"
    }
  }
};
