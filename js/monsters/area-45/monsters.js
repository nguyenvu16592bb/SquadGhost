/* Quái Area 45-1 (Tuyết băng golem): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "45-1",
  "kinds": [
    "a45Grunt",
    "a45Brute"
  ],
  "boss": "a45Boss",
  "raidBoss": "a45Raid",
  "elites": [
    "a45Brute",
    "a45Grunt",
    "a45Brute"
  ],
  "stats": {
    "a45Grunt": {
      "name": "Golem băng",
      "hp": 830,
      "speed": 1.5,
      "dmg": 69,
      "townDmg": 9,
      "green": 220,
      "weight": 5,
      "variant": "Tuyết băng golem",
      "accent": "#7fd4ff"
    },
    "a45Brute": {
      "name": "Sói băng",
      "hp": 1577,
      "speed": 1.23,
      "dmg": 81,
      "townDmg": 12,
      "green": 340,
      "weight": 3,
      "variant": "Tuyết băng golem",
      "accent": "#7fd4ff"
    },
    "a45Boss": {
      "name": "Boss Golem Băng Chúa",
      "hp": 14100,
      "speed": 0.82,
      "dmg": 245,
      "townDmg": 34,
      "green": 4000,
      "weight": 0,
      "variant": "Tuyết băng golem",
      "accent": "#7fd4ff"
    },
    "a45Raid": {
      "name": "Boss Golem Băng Chúa (Raid)",
      "hp": 17800,
      "speed": 0.88,
      "dmg": 275,
      "townDmg": 34,
      "green": 5350,
      "weight": 0,
      "variant": "Tuyết băng golem",
      "accent": "#7fd4ff"
    }
  }
};
