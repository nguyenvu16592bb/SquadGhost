/* Quái Area 8-1 (Tuyết yeti): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "8-1",
  "kinds": [
    "a08Grunt",
    "a08Brute"
  ],
  "boss": "a08Boss",
  "raidBoss": "a08Raid",
  "elites": [
    "a08Brute",
    "a08Grunt",
    "a08Brute"
  ],
  "stats": {
    "a08Grunt": {
      "name": "Yeti tuyết",
      "hp": 238,
      "speed": 1.77,
      "dmg": 32,
      "townDmg": 9,
      "green": 72,
      "weight": 5,
      "variant": "Tuyết yeti",
      "accent": "#7fd4ff"
    },
    "a08Brute": {
      "name": "Sói tuyết",
      "hp": 452,
      "speed": 1.15,
      "dmg": 44,
      "townDmg": 12,
      "green": 118,
      "weight": 3,
      "variant": "Tuyết yeti",
      "accent": "#7fd4ff"
    },
    "a08Boss": {
      "name": "Boss Yeti Trắng",
      "hp": 4480,
      "speed": 0.82,
      "dmg": 134,
      "townDmg": 34,
      "green": 1410,
      "weight": 0,
      "variant": "Tuyết yeti",
      "accent": "#7fd4ff"
    },
    "a08Raid": {
      "name": "Boss Yeti Trắng (Raid)",
      "hp": 5960,
      "speed": 0.88,
      "dmg": 164,
      "townDmg": 34,
      "green": 2020,
      "weight": 0,
      "variant": "Tuyết yeti",
      "accent": "#7fd4ff"
    }
  }
};
