/* Quái Area 67-3 (Cống độc blob): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "67-3",
  "kinds": [
    "a67Grunt",
    "a67Brute"
  ],
  "boss": "a67Boss",
  "raidBoss": "a67Raid",
  "elites": [
    "a67Brute",
    "a67Grunt",
    "a67Brute"
  ],
  "stats": {
    "a67Grunt": {
      "name": "Blob độc",
      "hp": 1182,
      "speed": 1.68,
      "dmg": 91,
      "townDmg": 9,
      "green": 308,
      "weight": 5,
      "variant": "Cống độc blob",
      "accent": "#37e08a"
    },
    "a67Brute": {
      "name": "Quái cống xanh",
      "hp": 2245,
      "speed": 1.39,
      "dmg": 103,
      "townDmg": 12,
      "green": 472,
      "weight": 3,
      "variant": "Cống độc blob",
      "accent": "#37e08a"
    },
    "a67Boss": {
      "name": "Boss Blob Chúa",
      "hp": 19820,
      "speed": 0.82,
      "dmg": 311,
      "townDmg": 34,
      "green": 5540,
      "weight": 0,
      "variant": "Cống độc blob",
      "accent": "#37e08a"
    },
    "a67Raid": {
      "name": "Boss Blob Chúa (Raid)",
      "hp": 24840,
      "speed": 0.88,
      "dmg": 341,
      "townDmg": 34,
      "green": 7330,
      "weight": 0,
      "variant": "Cống độc blob",
      "accent": "#37e08a"
    }
  }
};
