/* Quái Area 59-3 (Đảo núi lửa): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "59-3",
  "kinds": [
    "a59Grunt",
    "a59Brute"
  ],
  "boss": "a59Boss",
  "raidBoss": "a59Raid",
  "elites": [
    "a59Brute",
    "a59Grunt",
    "a59Brute"
  ],
  "stats": {
    "a59Grunt": {
      "name": "Golem đảo lửa",
      "hp": 1054,
      "speed": 1.86,
      "dmg": 83,
      "townDmg": 9,
      "green": 276,
      "weight": 5,
      "variant": "Đảo núi lửa",
      "accent": "#ff7a1a"
    },
    "a59Brute": {
      "name": "Quái nham thạch",
      "hp": 2002,
      "speed": 1.39,
      "dmg": 95,
      "townDmg": 12,
      "green": 424,
      "weight": 3,
      "variant": "Đảo núi lửa",
      "accent": "#ff7a1a"
    },
    "a59Boss": {
      "name": "Boss Golem Núi Lửa",
      "hp": 17740,
      "speed": 0.82,
      "dmg": 287,
      "townDmg": 34,
      "green": 4980,
      "weight": 0,
      "variant": "Đảo núi lửa",
      "accent": "#ff7a1a"
    },
    "a59Raid": {
      "name": "Boss Golem Núi Lửa (Raid)",
      "hp": 22280,
      "speed": 0.88,
      "dmg": 317,
      "townDmg": 34,
      "green": 6610,
      "weight": 0,
      "variant": "Đảo núi lửa",
      "accent": "#ff7a1a"
    }
  }
};
