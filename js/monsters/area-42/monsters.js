/* Quái Area 42-2 (Kho container robot): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "42-2",
  "kinds": [
    "a42Grunt",
    "a42Brute"
  ],
  "boss": "a42Boss",
  "raidBoss": "a42Raid",
  "elites": [
    "a42Brute",
    "a42Grunt",
    "a42Brute"
  ],
  "stats": {
    "a42Grunt": {
      "name": "Robot kho",
      "hp": 782,
      "speed": 1.68,
      "dmg": 66,
      "townDmg": 9,
      "green": 208,
      "weight": 5,
      "variant": "Kho container robot",
      "accent": "#2f7fc4"
    },
    "a42Brute": {
      "name": "Xe nâng quái",
      "hp": 1485,
      "speed": 1.31,
      "dmg": 78,
      "townDmg": 12,
      "green": 322,
      "weight": 3,
      "variant": "Kho container robot",
      "accent": "#2f7fc4"
    },
    "a42Boss": {
      "name": "Boss Robot Kho Trưởng",
      "hp": 13320,
      "speed": 0.82,
      "dmg": 236,
      "townDmg": 34,
      "green": 3790,
      "weight": 0,
      "variant": "Kho container robot",
      "accent": "#2f7fc4"
    },
    "a42Raid": {
      "name": "Boss Robot Kho Trưởng (Raid)",
      "hp": 16840,
      "speed": 0.88,
      "dmg": 266,
      "townDmg": 34,
      "green": 5080,
      "weight": 0,
      "variant": "Kho container robot",
      "accent": "#2f7fc4"
    }
  }
};
