/* Quái Area 11-2 (Thành cháy titan): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "11-2",
  "kinds": [
    "a11Grunt",
    "a11Brute"
  ],
  "boss": "a11Boss",
  "raidBoss": "a11Raid",
  "elites": [
    "a11Brute",
    "a11Grunt",
    "a11Brute"
  ],
  "stats": {
    "a11Grunt": {
      "name": "Titan lửa nhỏ",
      "hp": 286,
      "speed": 1.59,
      "dmg": 35,
      "townDmg": 9,
      "green": 84,
      "weight": 5,
      "variant": "Thành cháy titan",
      "accent": "#ff7a1a"
    },
    "a11Brute": {
      "name": "Quái tro tàn",
      "hp": 543,
      "speed": 1.39,
      "dmg": 47,
      "townDmg": 12,
      "green": 136,
      "weight": 3,
      "variant": "Thành cháy titan",
      "accent": "#ff7a1a"
    },
    "a11Boss": {
      "name": "Boss Titan Đỏ",
      "hp": 5260,
      "speed": 0.82,
      "dmg": 143,
      "townDmg": 34,
      "green": 1620,
      "weight": 0,
      "variant": "Thành cháy titan",
      "accent": "#ff7a1a"
    },
    "a11Raid": {
      "name": "Boss Titan Đỏ (Raid)",
      "hp": 6920,
      "speed": 0.88,
      "dmg": 173,
      "townDmg": 34,
      "green": 2290,
      "weight": 0,
      "variant": "Thành cháy titan",
      "accent": "#ff7a1a"
    }
  }
};
