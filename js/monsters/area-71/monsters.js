/* Quái Area 71-3 (Kho hàng mech giáp): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "71-3",
  "kinds": [
    "a71Grunt",
    "a71Brute"
  ],
  "boss": "a71Boss",
  "raidBoss": "a71Raid",
  "elites": [
    "a71Brute",
    "a71Grunt",
    "a71Brute"
  ],
  "stats": {
    "a71Grunt": {
      "name": "Mech giáp kho",
      "hp": 1246,
      "speed": 1.59,
      "dmg": 95,
      "townDmg": 9,
      "green": 324,
      "weight": 5,
      "variant": "Kho hàng mech giáp",
      "accent": "#e0a52a"
    },
    "a71Brute": {
      "name": "Robot nâng hàng",
      "hp": 2367,
      "speed": 1.39,
      "dmg": 107,
      "townDmg": 12,
      "green": 496,
      "weight": 3,
      "variant": "Kho hàng mech giáp",
      "accent": "#e0a52a"
    },
    "a71Boss": {
      "name": "Boss Mech Giáp Chúa",
      "hp": 20860,
      "speed": 0.82,
      "dmg": 323,
      "townDmg": 34,
      "green": 5820,
      "weight": 0,
      "variant": "Kho hàng mech giáp",
      "accent": "#e0a52a"
    },
    "a71Raid": {
      "name": "Boss Mech Giáp Chúa (Raid)",
      "hp": 26120,
      "speed": 0.88,
      "dmg": 353,
      "townDmg": 34,
      "green": 7690,
      "weight": 0,
      "variant": "Kho hàng mech giáp",
      "accent": "#e0a52a"
    }
  }
};
