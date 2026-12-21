/* Quái Area 39-3 (Phố cổ đèn lồng): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "39-3",
  "kinds": [
    "a39Grunt",
    "a39Brute"
  ],
  "boss": "a39Boss",
  "raidBoss": "a39Raid",
  "elites": [
    "a39Brute",
    "a39Grunt",
    "a39Brute"
  ],
  "stats": {
    "a39Grunt": {
      "name": "Quái phố cổ",
      "hp": 734,
      "speed": 1.86,
      "dmg": 63,
      "townDmg": 9,
      "green": 196,
      "weight": 5,
      "variant": "Phố cổ đèn lồng",
      "accent": "#ff4d9d"
    },
    "a39Brute": {
      "name": "Quái đèn lồng",
      "hp": 1394,
      "speed": 1.39,
      "dmg": 75,
      "townDmg": 12,
      "green": 304,
      "weight": 3,
      "variant": "Phố cổ đèn lồng",
      "accent": "#ff4d9d"
    },
    "a39Boss": {
      "name": "Boss Quái Phố Cổ",
      "hp": 12540,
      "speed": 0.82,
      "dmg": 227,
      "townDmg": 34,
      "green": 3580,
      "weight": 0,
      "variant": "Phố cổ đèn lồng",
      "accent": "#ff4d9d"
    },
    "a39Raid": {
      "name": "Boss Quái Phố Cổ (Raid)",
      "hp": 15880,
      "speed": 0.88,
      "dmg": 257,
      "townDmg": 34,
      "green": 4810,
      "weight": 0,
      "variant": "Phố cổ đèn lồng",
      "accent": "#ff4d9d"
    }
  }
};
