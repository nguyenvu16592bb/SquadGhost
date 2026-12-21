/* Quái Area 66-2 (Cầu neon robot bay): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "66-2",
  "kinds": [
    "a66Grunt",
    "a66Brute"
  ],
  "boss": "a66Boss",
  "raidBoss": "a66Raid",
  "elites": [
    "a66Brute",
    "a66Grunt",
    "a66Brute"
  ],
  "stats": {
    "a66Grunt": {
      "name": "Robot bay neon",
      "hp": 1166,
      "speed": 1.59,
      "dmg": 90,
      "townDmg": 9,
      "green": 304,
      "weight": 5,
      "variant": "Cầu neon robot bay",
      "accent": "#ff4d9d"
    },
    "a66Brute": {
      "name": "Drone phố",
      "hp": 2215,
      "speed": 1.31,
      "dmg": 102,
      "townDmg": 12,
      "green": 466,
      "weight": 3,
      "variant": "Cầu neon robot bay",
      "accent": "#ff4d9d"
    },
    "a66Boss": {
      "name": "Boss Robot Bay Chúa",
      "hp": 19560,
      "speed": 0.82,
      "dmg": 308,
      "townDmg": 34,
      "green": 5470,
      "weight": 0,
      "variant": "Cầu neon robot bay",
      "accent": "#ff4d9d"
    },
    "a66Raid": {
      "name": "Boss Robot Bay Chúa (Raid)",
      "hp": 24520,
      "speed": 0.88,
      "dmg": 338,
      "townDmg": 34,
      "green": 7240,
      "weight": 0,
      "variant": "Cầu neon robot bay",
      "accent": "#ff4d9d"
    }
  }
};
