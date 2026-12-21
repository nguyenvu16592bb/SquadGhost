/* Quái Area 68-4 (Trạm radar yeti sừng): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "68-4",
  "kinds": [
    "a68Grunt",
    "a68Brute"
  ],
  "boss": "a68Boss",
  "raidBoss": "a68Raid",
  "elites": [
    "a68Brute",
    "a68Grunt",
    "a68Brute"
  ],
  "stats": {
    "a68Grunt": {
      "name": "Yeti sừng",
      "hp": 1198,
      "speed": 1.77,
      "dmg": 92,
      "townDmg": 9,
      "green": 312,
      "weight": 5,
      "variant": "Trạm radar yeti sừng",
      "accent": "#7fd4ff"
    },
    "a68Brute": {
      "name": "Sói trạm radar",
      "hp": 2276,
      "speed": 1.15,
      "dmg": 104,
      "townDmg": 12,
      "green": 478,
      "weight": 3,
      "variant": "Trạm radar yeti sừng",
      "accent": "#7fd4ff"
    },
    "a68Boss": {
      "name": "Boss Yeti Sừng Chúa",
      "hp": 20080,
      "speed": 0.82,
      "dmg": 314,
      "townDmg": 34,
      "green": 5610,
      "weight": 0,
      "variant": "Trạm radar yeti sừng",
      "accent": "#7fd4ff"
    },
    "a68Raid": {
      "name": "Boss Yeti Sừng Chúa (Raid)",
      "hp": 25160,
      "speed": 0.88,
      "dmg": 344,
      "townDmg": 34,
      "green": 7420,
      "weight": 0,
      "variant": "Trạm radar yeti sừng",
      "accent": "#7fd4ff"
    }
  }
};
