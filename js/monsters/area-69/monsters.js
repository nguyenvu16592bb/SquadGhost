/* Quái Area 69-1 (Tàu hàng cua khổng lồ): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "69-1",
  "kinds": [
    "a69Grunt",
    "a69Brute"
  ],
  "boss": "a69Boss",
  "raidBoss": "a69Raid",
  "elites": [
    "a69Brute",
    "a69Grunt",
    "a69Brute"
  ],
  "stats": {
    "a69Grunt": {
      "name": "Cua tàu hàng",
      "hp": 1214,
      "speed": 1.86,
      "dmg": 93,
      "townDmg": 9,
      "green": 316,
      "weight": 5,
      "variant": "Tàu hàng cua khổng lồ",
      "accent": "#e07b2a"
    },
    "a69Brute": {
      "name": "Quái boong hàng",
      "hp": 2306,
      "speed": 1.23,
      "dmg": 105,
      "townDmg": 12,
      "green": 484,
      "weight": 3,
      "variant": "Tàu hàng cua khổng lồ",
      "accent": "#e07b2a"
    },
    "a69Boss": {
      "name": "Boss Cua Tàu Hàng",
      "hp": 20340,
      "speed": 0.82,
      "dmg": 317,
      "townDmg": 34,
      "green": 5680,
      "weight": 0,
      "variant": "Tàu hàng cua khổng lồ",
      "accent": "#e07b2a"
    },
    "a69Raid": {
      "name": "Boss Cua Tàu Hàng (Raid)",
      "hp": 25480,
      "speed": 0.88,
      "dmg": 347,
      "townDmg": 34,
      "green": 7510,
      "weight": 0,
      "variant": "Tàu hàng cua khổng lồ",
      "accent": "#e07b2a"
    }
  }
};
