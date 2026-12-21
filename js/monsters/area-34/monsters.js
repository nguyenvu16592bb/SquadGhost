/* Quái Area 34-2 (Cầu quái biển): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "34-2",
  "kinds": [
    "a34Grunt",
    "a34Brute"
  ],
  "boss": "a34Boss",
  "raidBoss": "a34Raid",
  "elites": [
    "a34Brute",
    "a34Grunt",
    "a34Brute"
  ],
  "stats": {
    "a34Grunt": {
      "name": "Quái cầu biển",
      "hp": 654,
      "speed": 1.86,
      "dmg": 58,
      "townDmg": 9,
      "green": 176,
      "weight": 5,
      "variant": "Cầu quái biển",
      "accent": "#19d3ff"
    },
    "a34Brute": {
      "name": "Cua cầu",
      "hp": 1242,
      "speed": 1.31,
      "dmg": 70,
      "townDmg": 12,
      "green": 274,
      "weight": 3,
      "variant": "Cầu quái biển",
      "accent": "#19d3ff"
    },
    "a34Boss": {
      "name": "Boss Quái Biển Cầu",
      "hp": 11240,
      "speed": 0.82,
      "dmg": 212,
      "townDmg": 34,
      "green": 3230,
      "weight": 0,
      "variant": "Cầu quái biển",
      "accent": "#19d3ff"
    },
    "a34Raid": {
      "name": "Boss Quái Biển Cầu (Raid)",
      "hp": 14280,
      "speed": 0.88,
      "dmg": 242,
      "townDmg": 34,
      "green": 4360,
      "weight": 0,
      "variant": "Cầu quái biển",
      "accent": "#19d3ff"
    }
  }
};
