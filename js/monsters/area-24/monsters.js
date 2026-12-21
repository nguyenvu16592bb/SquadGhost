/* Quái Area 24-4 (Dung nham golem lửa): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "24-4",
  "kinds": [
    "a24Grunt",
    "a24Brute"
  ],
  "boss": "a24Boss",
  "raidBoss": "a24Raid",
  "elites": [
    "a24Brute",
    "a24Grunt",
    "a24Brute"
  ],
  "stats": {
    "a24Grunt": {
      "name": "Golem dung nham",
      "hp": 494,
      "speed": 1.86,
      "dmg": 48,
      "townDmg": 9,
      "green": 136,
      "weight": 5,
      "variant": "Dung nham golem lửa",
      "accent": "#ff7a1a"
    },
    "a24Brute": {
      "name": "Quái tro lửa",
      "hp": 938,
      "speed": 1.15,
      "dmg": 60,
      "townDmg": 12,
      "green": 214,
      "weight": 3,
      "variant": "Dung nham golem lửa",
      "accent": "#ff7a1a"
    },
    "a24Boss": {
      "name": "Boss Golem Lửa Chúa",
      "hp": 8640,
      "speed": 0.82,
      "dmg": 182,
      "townDmg": 34,
      "green": 2530,
      "weight": 0,
      "variant": "Dung nham golem lửa",
      "accent": "#ff7a1a"
    },
    "a24Raid": {
      "name": "Boss Golem Lửa Chúa (Raid)",
      "hp": 11080,
      "speed": 0.88,
      "dmg": 212,
      "townDmg": 34,
      "green": 3460,
      "weight": 0,
      "variant": "Dung nham golem lửa",
      "accent": "#ff7a1a"
    }
  }
};
