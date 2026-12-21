/* Quái Area 83-3 (Thành cháy khổng lồ hơi nước): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "83-3",
  "kinds": [
    "a83Grunt",
    "a83Brute"
  ],
  "boss": "a83Boss",
  "raidBoss": "a83Raid",
  "elites": [
    "a83Brute",
    "a83Grunt",
    "a83Brute"
  ],
  "stats": {
    "a83Grunt": {
      "name": "Khổng lồ hơi nước",
      "hp": 1438,
      "speed": 1.77,
      "dmg": 107,
      "townDmg": 9,
      "green": 372,
      "weight": 5,
      "variant": "Thành cháy khổng lồ hơi nước",
      "accent": "#ff7a1a"
    },
    "a83Brute": {
      "name": "Quái thành cháy",
      "hp": 2732,
      "speed": 1.39,
      "dmg": 119,
      "townDmg": 12,
      "green": 568,
      "weight": 3,
      "variant": "Thành cháy khổng lồ hơi nước",
      "accent": "#ff7a1a"
    },
    "a83Boss": {
      "name": "Boss Khổng Lồ Hơi Nước",
      "hp": 23980,
      "speed": 0.82,
      "dmg": 359,
      "townDmg": 34,
      "green": 6660,
      "weight": 0,
      "variant": "Thành cháy khổng lồ hơi nước",
      "accent": "#ff7a1a"
    },
    "a83Raid": {
      "name": "Boss Khổng Lồ Hơi Nước (Raid)",
      "hp": 29960,
      "speed": 0.88,
      "dmg": 389,
      "townDmg": 34,
      "green": 8770,
      "weight": 0,
      "variant": "Thành cháy khổng lồ hơi nước",
      "accent": "#ff7a1a"
    }
  }
};
