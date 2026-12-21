/* Quái Area 90-2 (Thành núi lửa quỷ lửa). Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "90-2",
  "kinds": [
    "a90Grunt",
    "a90Brute"
  ],
  "boss": "a90Boss",
  "raidBoss": "a90Raid",
  "elites": [
    "a90Brute",
    "a90Grunt",
    "a90Brute"
  ],
  "stats": {
    "a90Grunt": {
      "name": "Quỷ lửa thành",
      "hp": 1550,
      "speed": 1.6,
      "dmg": 114,
      "townDmg": 9,
      "green": 400,
      "weight": 5,
      "variant": "Thành núi lửa quỷ lửa",
      "accent": "#ff7a1a"
    },
    "a90Brute": {
      "name": "Quái nham thạch",
      "hp": 2945,
      "speed": 1.25,
      "dmg": 126,
      "townDmg": 12,
      "green": 610,
      "weight": 3,
      "variant": "Thành núi lửa quỷ lửa",
      "accent": "#ff7a1a"
    },
    "a90Boss": {
      "name": "Boss Quỷ Lửa Chúa",
      "hp": 25800,
      "speed": 0.82,
      "dmg": 380,
      "townDmg": 34,
      "green": 7150,
      "weight": 0,
      "variant": "Thành núi lửa quỷ lửa",
      "accent": "#ff7a1a"
    },
    "a90Raid": {
      "name": "Boss Quỷ Lửa Chúa (Raid)",
      "hp": 32200,
      "speed": 0.88,
      "dmg": 410,
      "townDmg": 34,
      "green": 9400,
      "weight": 0,
      "variant": "Thành núi lửa quỷ lửa",
      "accent": "#ff7a1a"
    }
  }
};
