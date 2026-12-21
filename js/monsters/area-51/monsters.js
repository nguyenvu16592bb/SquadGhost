/* Quái Area 51-3 (Nhà máy điện): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "51-3",
  "kinds": [
    "a51Grunt",
    "a51Brute"
  ],
  "boss": "a51Boss",
  "raidBoss": "a51Raid",
  "elites": [
    "a51Brute",
    "a51Grunt",
    "a51Brute"
  ],
  "stats": {
    "a51Grunt": {
      "name": "Robot điện",
      "hp": 926,
      "speed": 1.59,
      "dmg": 75,
      "townDmg": 9,
      "green": 244,
      "weight": 5,
      "variant": "Nhà máy điện",
      "accent": "#ffd94d"
    },
    "a51Brute": {
      "name": "Quái biến áp",
      "hp": 1759,
      "speed": 1.39,
      "dmg": 87,
      "townDmg": 12,
      "green": 376,
      "weight": 3,
      "variant": "Nhà máy điện",
      "accent": "#ffd94d"
    },
    "a51Boss": {
      "name": "Boss Robot Điện Chúa",
      "hp": 15660,
      "speed": 0.82,
      "dmg": 263,
      "townDmg": 34,
      "green": 4420,
      "weight": 0,
      "variant": "Nhà máy điện",
      "accent": "#ffd94d"
    },
    "a51Raid": {
      "name": "Boss Robot Điện Chúa (Raid)",
      "hp": 19720,
      "speed": 0.88,
      "dmg": 293,
      "townDmg": 34,
      "green": 5890,
      "weight": 0,
      "variant": "Nhà máy điện",
      "accent": "#ffd94d"
    }
  }
};
