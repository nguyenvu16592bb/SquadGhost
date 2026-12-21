/* Quái Area 3-3 (Ga tàu zombie): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "3-3",
  "kinds": [
    "a03Grunt",
    "a03Brute"
  ],
  "boss": "a03Boss",
  "raidBoss": "a03Raid",
  "elites": [
    "a03Brute",
    "a03Grunt",
    "a03Brute"
  ],
  "stats": {
    "a03Grunt": {
      "name": "Zombie ga tàu",
      "hp": 158,
      "speed": 1.77,
      "dmg": 27,
      "townDmg": 9,
      "green": 52,
      "weight": 5,
      "variant": "Ga tàu zombie",
      "accent": "#ffd94d"
    },
    "a03Brute": {
      "name": "Quái bò đường ray",
      "hp": 300,
      "speed": 1.39,
      "dmg": 39,
      "townDmg": 12,
      "green": 88,
      "weight": 3,
      "variant": "Ga tàu zombie",
      "accent": "#ffd94d"
    },
    "a03Boss": {
      "name": "Boss Trưởng Ga",
      "hp": 3180,
      "speed": 0.82,
      "dmg": 119,
      "townDmg": 34,
      "green": 1060,
      "weight": 0,
      "variant": "Ga tàu zombie",
      "accent": "#ffd94d"
    },
    "a03Raid": {
      "name": "Boss Trưởng Ga (Raid)",
      "hp": 4360,
      "speed": 0.88,
      "dmg": 149,
      "townDmg": 34,
      "green": 1570,
      "weight": 0,
      "variant": "Ga tàu zombie",
      "accent": "#ffd94d"
    }
  }
};
