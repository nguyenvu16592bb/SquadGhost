/* Quái Area 40-4 (Sân thượng bạch tuộc): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "40-4",
  "kinds": [
    "a40Grunt",
    "a40Brute"
  ],
  "boss": "a40Boss",
  "raidBoss": "a40Raid",
  "elites": [
    "a40Brute",
    "a40Grunt",
    "a40Brute"
  ],
  "stats": {
    "a40Grunt": {
      "name": "Bạch tuộc sân thượng",
      "hp": 750,
      "speed": 1.5,
      "dmg": 64,
      "townDmg": 9,
      "green": 200,
      "weight": 5,
      "variant": "Sân thượng bạch tuộc",
      "accent": "#ff9ec4"
    },
    "a40Brute": {
      "name": "Quái mái nhà",
      "hp": 1425,
      "speed": 1.15,
      "dmg": 76,
      "townDmg": 12,
      "green": 310,
      "weight": 3,
      "variant": "Sân thượng bạch tuộc",
      "accent": "#ff9ec4"
    },
    "a40Boss": {
      "name": "Boss Bạch Tuộc Mái",
      "hp": 12800,
      "speed": 0.82,
      "dmg": 230,
      "townDmg": 34,
      "green": 3650,
      "weight": 0,
      "variant": "Sân thượng bạch tuộc",
      "accent": "#ff9ec4"
    },
    "a40Raid": {
      "name": "Boss Bạch Tuộc Mái (Raid)",
      "hp": 16200,
      "speed": 0.88,
      "dmg": 260,
      "townDmg": 34,
      "green": 4900,
      "weight": 0,
      "variant": "Sân thượng bạch tuộc",
      "accent": "#ff9ec4"
    }
  }
};
