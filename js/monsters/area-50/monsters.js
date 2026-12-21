/* Quái Area 50-2 (Hầm metro): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "50-2",
  "kinds": [
    "a50Grunt",
    "a50Brute"
  ],
  "boss": "a50Boss",
  "raidBoss": "a50Raid",
  "elites": [
    "a50Brute",
    "a50Grunt",
    "a50Brute"
  ],
  "stats": {
    "a50Grunt": {
      "name": "Quái metro",
      "hp": 910,
      "speed": 1.5,
      "dmg": 74,
      "townDmg": 9,
      "green": 240,
      "weight": 5,
      "variant": "Hầm metro",
      "accent": "#ffd94d"
    },
    "a50Brute": {
      "name": "Chuột hầm",
      "hp": 1729,
      "speed": 1.31,
      "dmg": 86,
      "townDmg": 12,
      "green": 370,
      "weight": 3,
      "variant": "Hầm metro",
      "accent": "#ffd94d"
    },
    "a50Boss": {
      "name": "Boss Quái Tàu Metro",
      "hp": 15400,
      "speed": 0.82,
      "dmg": 260,
      "townDmg": 34,
      "green": 4350,
      "weight": 0,
      "variant": "Hầm metro",
      "accent": "#ffd94d"
    },
    "a50Raid": {
      "name": "Boss Quái Tàu Metro (Raid)",
      "hp": 19400,
      "speed": 0.88,
      "dmg": 290,
      "townDmg": 34,
      "green": 5800,
      "weight": 0,
      "variant": "Hầm metro",
      "accent": "#ffd94d"
    }
  }
};
