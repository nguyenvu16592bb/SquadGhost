/* Quái Area 9-2 (Cảng quái biển): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "9-2",
  "kinds": [
    "a09Grunt",
    "a09Brute"
  ],
  "boss": "a09Boss",
  "raidBoss": "a09Raid",
  "elites": [
    "a09Brute",
    "a09Grunt",
    "a09Brute"
  ],
  "stats": {
    "a09Grunt": {
      "name": "Quái biển cảng",
      "hp": 254,
      "speed": 1.86,
      "dmg": 33,
      "townDmg": 9,
      "green": 76,
      "weight": 5,
      "variant": "Cảng quái biển",
      "accent": "#19d3ff"
    },
    "a09Brute": {
      "name": "Cua container",
      "hp": 482,
      "speed": 1.23,
      "dmg": 45,
      "townDmg": 12,
      "green": 124,
      "weight": 3,
      "variant": "Cảng quái biển",
      "accent": "#19d3ff"
    },
    "a09Boss": {
      "name": "Boss Quái Biển Cảng",
      "hp": 4740,
      "speed": 0.82,
      "dmg": 137,
      "townDmg": 34,
      "green": 1480,
      "weight": 0,
      "variant": "Cảng quái biển",
      "accent": "#19d3ff"
    },
    "a09Raid": {
      "name": "Boss Quái Biển Cảng (Raid)",
      "hp": 6280,
      "speed": 0.88,
      "dmg": 167,
      "townDmg": 34,
      "green": 2110,
      "weight": 0,
      "variant": "Cảng quái biển",
      "accent": "#19d3ff"
    }
  }
};
