/* Quái Area 48-4 (Thành cháy titan đỏ): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "48-4",
  "kinds": [
    "a48Grunt",
    "a48Brute"
  ],
  "boss": "a48Boss",
  "raidBoss": "a48Raid",
  "elites": [
    "a48Brute",
    "a48Grunt",
    "a48Brute"
  ],
  "stats": {
    "a48Grunt": {
      "name": "Titan đỏ",
      "hp": 878,
      "speed": 1.77,
      "dmg": 72,
      "townDmg": 9,
      "green": 232,
      "weight": 5,
      "variant": "Thành cháy titan đỏ",
      "accent": "#ff3b30"
    },
    "a48Brute": {
      "name": "Quái lửa thành",
      "hp": 1668,
      "speed": 1.15,
      "dmg": 84,
      "townDmg": 12,
      "green": 358,
      "weight": 3,
      "variant": "Thành cháy titan đỏ",
      "accent": "#ff3b30"
    },
    "a48Boss": {
      "name": "Boss Titan Đỏ Chúa",
      "hp": 14880,
      "speed": 0.82,
      "dmg": 254,
      "townDmg": 34,
      "green": 4210,
      "weight": 0,
      "variant": "Thành cháy titan đỏ",
      "accent": "#ff3b30"
    },
    "a48Raid": {
      "name": "Boss Titan Đỏ Chúa (Raid)",
      "hp": 18760,
      "speed": 0.88,
      "dmg": 284,
      "townDmg": 34,
      "green": 5620,
      "weight": 0,
      "variant": "Thành cháy titan đỏ",
      "accent": "#ff3b30"
    }
  }
};
