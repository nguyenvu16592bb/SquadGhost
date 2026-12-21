/* Quái Area 73-1 (Tường thành khổng lồ cười): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "73-1",
  "kinds": [
    "a73Grunt",
    "a73Brute"
  ],
  "boss": "a73Boss",
  "raidBoss": "a73Raid",
  "elites": [
    "a73Brute",
    "a73Grunt",
    "a73Brute"
  ],
  "stats": {
    "a73Grunt": {
      "name": "Khổng lồ tường thành",
      "hp": 1278,
      "speed": 1.77,
      "dmg": 97,
      "townDmg": 9,
      "green": 332,
      "weight": 5,
      "variant": "Tường thành khổng lồ cười",
      "accent": "#8a5a33"
    },
    "a73Brute": {
      "name": "Khổng lồ con",
      "hp": 2428,
      "speed": 1.23,
      "dmg": 109,
      "townDmg": 12,
      "green": 508,
      "weight": 3,
      "variant": "Tường thành khổng lồ cười",
      "accent": "#8a5a33"
    },
    "a73Boss": {
      "name": "Boss Khổng Lồ Cười",
      "hp": 21380,
      "speed": 0.82,
      "dmg": 329,
      "townDmg": 34,
      "green": 5960,
      "weight": 0,
      "variant": "Tường thành khổng lồ cười",
      "accent": "#8a5a33"
    },
    "a73Raid": {
      "name": "Boss Khổng Lồ Cười (Raid)",
      "hp": 26760,
      "speed": 0.88,
      "dmg": 359,
      "townDmg": 34,
      "green": 7870,
      "weight": 0,
      "variant": "Tường thành khổng lồ cười",
      "accent": "#8a5a33"
    }
  }
};
