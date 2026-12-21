/* Quái Area 7-2 (Lab alien): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "7-2",
  "kinds": [
    "a07Grunt",
    "a07Brute"
  ],
  "boss": "a07Boss",
  "raidBoss": "a07Raid",
  "elites": [
    "a07Brute",
    "a07Grunt",
    "a07Brute"
  ],
  "stats": {
    "a07Grunt": {
      "name": "Alien lab",
      "hp": 222,
      "speed": 1.68,
      "dmg": 31,
      "townDmg": 9,
      "green": 68,
      "weight": 5,
      "variant": "Lab alien",
      "accent": "#37e08a"
    },
    "a07Brute": {
      "name": "Quái ống nghiệm",
      "hp": 421,
      "speed": 1.39,
      "dmg": 43,
      "townDmg": 12,
      "green": 112,
      "weight": 3,
      "variant": "Lab alien",
      "accent": "#37e08a"
    },
    "a07Boss": {
      "name": "Boss Alien Chúa",
      "hp": 4220,
      "speed": 0.82,
      "dmg": 131,
      "townDmg": 34,
      "green": 1340,
      "weight": 0,
      "variant": "Lab alien",
      "accent": "#37e08a"
    },
    "a07Raid": {
      "name": "Boss Alien Chúa (Raid)",
      "hp": 5640,
      "speed": 0.88,
      "dmg": 161,
      "townDmg": 34,
      "green": 1930,
      "weight": 0,
      "variant": "Lab alien",
      "accent": "#37e08a"
    }
  }
};
