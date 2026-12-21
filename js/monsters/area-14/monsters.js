/* Quái Area 14-2 (Dưới nước bạch tuộc): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "14-2",
  "kinds": [
    "a14Grunt",
    "a14Brute"
  ],
  "boss": "a14Boss",
  "raidBoss": "a14Raid",
  "elites": [
    "a14Brute",
    "a14Grunt",
    "a14Brute"
  ],
  "stats": {
    "a14Grunt": {
      "name": "Bạch tuộc con",
      "hp": 334,
      "speed": 1.86,
      "dmg": 38,
      "townDmg": 9,
      "green": 96,
      "weight": 5,
      "variant": "Dưới nước bạch tuộc",
      "accent": "#19d3ff"
    },
    "a14Brute": {
      "name": "Sứa phát sáng",
      "hp": 634,
      "speed": 1.31,
      "dmg": 50,
      "townDmg": 12,
      "green": 154,
      "weight": 3,
      "variant": "Dưới nước bạch tuộc",
      "accent": "#19d3ff"
    },
    "a14Boss": {
      "name": "Boss Bạch Tuộc Chúa",
      "hp": 6040,
      "speed": 0.82,
      "dmg": 152,
      "townDmg": 34,
      "green": 1830,
      "weight": 0,
      "variant": "Dưới nước bạch tuộc",
      "accent": "#19d3ff"
    },
    "a14Raid": {
      "name": "Boss Bạch Tuộc Chúa (Raid)",
      "hp": 7880,
      "speed": 0.88,
      "dmg": 182,
      "townDmg": 34,
      "green": 2560,
      "weight": 0,
      "variant": "Dưới nước bạch tuộc",
      "accent": "#19d3ff"
    }
  }
};
