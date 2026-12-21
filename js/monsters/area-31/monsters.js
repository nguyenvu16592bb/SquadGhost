/* Quái Area 31-3 (Bảo tàng tượng sống): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "31-3",
  "kinds": [
    "a31Grunt",
    "a31Brute"
  ],
  "boss": "a31Boss",
  "raidBoss": "a31Raid",
  "elites": [
    "a31Brute",
    "a31Grunt",
    "a31Brute"
  ],
  "stats": {
    "a31Grunt": {
      "name": "Tượng bảo tàng",
      "hp": 606,
      "speed": 1.59,
      "dmg": 55,
      "townDmg": 9,
      "green": 164,
      "weight": 5,
      "variant": "Bảo tàng tượng sống",
      "accent": "#c9a86a"
    },
    "a31Brute": {
      "name": "Quái tủ kính",
      "hp": 1151,
      "speed": 1.39,
      "dmg": 67,
      "townDmg": 12,
      "green": 256,
      "weight": 3,
      "variant": "Bảo tàng tượng sống",
      "accent": "#c9a86a"
    },
    "a31Boss": {
      "name": "Boss Tượng Cổ",
      "hp": 10460,
      "speed": 0.82,
      "dmg": 203,
      "townDmg": 34,
      "green": 3020,
      "weight": 0,
      "variant": "Bảo tàng tượng sống",
      "accent": "#c9a86a"
    },
    "a31Raid": {
      "name": "Boss Tượng Cổ (Raid)",
      "hp": 13320,
      "speed": 0.88,
      "dmg": 233,
      "townDmg": 34,
      "green": 4090,
      "weight": 0,
      "variant": "Bảo tàng tượng sống",
      "accent": "#c9a86a"
    }
  }
};
