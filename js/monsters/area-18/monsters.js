/* Quái Area 18-4 (Mall mech): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "18-4",
  "kinds": [
    "a18Grunt",
    "a18Brute"
  ],
  "boss": "a18Boss",
  "raidBoss": "a18Raid",
  "elites": [
    "a18Brute",
    "a18Grunt",
    "a18Brute"
  ],
  "stats": {
    "a18Grunt": {
      "name": "Mech mall",
      "hp": 398,
      "speed": 1.77,
      "dmg": 42,
      "townDmg": 9,
      "green": 112,
      "weight": 5,
      "variant": "Mall mech",
      "accent": "#ff4d9d"
    },
    "a18Brute": {
      "name": "Robot bán hàng",
      "hp": 756,
      "speed": 1.31,
      "dmg": 54,
      "townDmg": 12,
      "green": 178,
      "weight": 3,
      "variant": "Mall mech",
      "accent": "#ff4d9d"
    },
    "a18Boss": {
      "name": "Boss Mech Trung Tâm",
      "hp": 7080,
      "speed": 0.82,
      "dmg": 164,
      "townDmg": 34,
      "green": 2110,
      "weight": 0,
      "variant": "Mall mech",
      "accent": "#ff4d9d"
    },
    "a18Raid": {
      "name": "Boss Mech Trung Tâm (Raid)",
      "hp": 9160,
      "speed": 0.88,
      "dmg": 194,
      "townDmg": 34,
      "green": 2920,
      "weight": 0,
      "variant": "Mall mech",
      "accent": "#ff4d9d"
    }
  }
};
