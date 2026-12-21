/* Quái Area 102-2 (Mỏ dung nham quỷ). Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "102-2",
  "kinds": [
    "a102Grunt",
    "a102Brute"
  ],
  "boss": "a102Boss",
  "raidBoss": "a102Raid",
  "elites": [
    "a102Brute",
    "a102Grunt",
    "a102Brute"
  ],
  "stats": {
    "a102Grunt": {
      "name": "Quỷ mỏ dung nham",
      "hp": 1742,
      "speed": 1.6,
      "dmg": 126,
      "townDmg": 9,
      "green": 448,
      "weight": 5,
      "variant": "Mỏ dung nham quỷ",
      "accent": "#ffd94d"
    },
    "a102Brute": {
      "name": "Quái thợ mỏ lửa",
      "hp": 3309,
      "speed": 1.25,
      "dmg": 138,
      "townDmg": 12,
      "green": 682,
      "weight": 3,
      "variant": "Mỏ dung nham quỷ",
      "accent": "#ffd94d"
    },
    "a102Boss": {
      "name": "Boss Quỷ Mỏ Chúa",
      "hp": 28920,
      "speed": 0.82,
      "dmg": 416,
      "townDmg": 34,
      "green": 7990,
      "weight": 0,
      "variant": "Mỏ dung nham quỷ",
      "accent": "#ffd94d"
    },
    "a102Raid": {
      "name": "Boss Quỷ Mỏ Chúa (Raid)",
      "hp": 36040,
      "speed": 0.88,
      "dmg": 446,
      "townDmg": 34,
      "green": 10480,
      "weight": 0,
      "variant": "Mỏ dung nham quỷ",
      "accent": "#ffd94d"
    }
  }
};
