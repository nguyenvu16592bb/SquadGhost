/* Quái Area 29-1 (Sân bay quái thú): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "29-1",
  "kinds": [
    "a29Grunt",
    "a29Brute"
  ],
  "boss": "a29Boss",
  "raidBoss": "a29Raid",
  "elites": [
    "a29Brute",
    "a29Grunt",
    "a29Brute"
  ],
  "stats": {
    "a29Grunt": {
      "name": "Quái thú sân bay",
      "hp": 574,
      "speed": 1.86,
      "dmg": 53,
      "townDmg": 9,
      "green": 156,
      "weight": 5,
      "variant": "Sân bay quái thú",
      "accent": "#4dc3ff"
    },
    "a29Brute": {
      "name": "Quái hành lý",
      "hp": 1090,
      "speed": 1.23,
      "dmg": 65,
      "townDmg": 12,
      "green": 244,
      "weight": 3,
      "variant": "Sân bay quái thú",
      "accent": "#4dc3ff"
    },
    "a29Boss": {
      "name": "Boss Thú Sân Bay",
      "hp": 9940,
      "speed": 0.82,
      "dmg": 197,
      "townDmg": 34,
      "green": 2880,
      "weight": 0,
      "variant": "Sân bay quái thú",
      "accent": "#4dc3ff"
    },
    "a29Raid": {
      "name": "Boss Thú Sân Bay (Raid)",
      "hp": 12680,
      "speed": 0.88,
      "dmg": 227,
      "townDmg": 34,
      "green": 3910,
      "weight": 0,
      "variant": "Sân bay quái thú",
      "accent": "#4dc3ff"
    }
  }
};
