/* Quái Area 2-2 (Sân thượng tượng nhiều tay): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "2-2",
  "kinds": [
    "a02Grunt",
    "a02Brute"
  ],
  "boss": "a02Boss",
  "raidBoss": "a02Raid",
  "elites": [
    "a02Brute",
    "a02Grunt",
    "a02Brute"
  ],
  "stats": {
    "a02Grunt": {
      "name": "Tượng hộ vệ",
      "hp": 142,
      "speed": 1.68,
      "dmg": 26,
      "townDmg": 9,
      "green": 48,
      "weight": 5,
      "variant": "Sân thượng tượng nhiều tay",
      "accent": "#ffd94d"
    },
    "a02Brute": {
      "name": "Quái sân thượng",
      "hp": 269,
      "speed": 1.31,
      "dmg": 38,
      "townDmg": 12,
      "green": 82,
      "weight": 3,
      "variant": "Sân thượng tượng nhiều tay",
      "accent": "#ffd94d"
    },
    "a02Boss": {
      "name": "Boss Tượng Nhiều Tay",
      "hp": 2920,
      "speed": 0.82,
      "dmg": 116,
      "townDmg": 34,
      "green": 990,
      "weight": 0,
      "variant": "Sân thượng tượng nhiều tay",
      "accent": "#ffd94d"
    },
    "a02Raid": {
      "name": "Boss Tượng Nhiều Tay (Raid)",
      "hp": 4040,
      "speed": 0.88,
      "dmg": 146,
      "townDmg": 34,
      "green": 1480,
      "weight": 0,
      "variant": "Sân thượng tượng nhiều tay",
      "accent": "#ffd94d"
    }
  }
};
