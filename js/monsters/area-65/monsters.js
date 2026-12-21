/* Quái Area 65-1 (Đền cổ golem đá): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "65-1",
  "kinds": [
    "a65Grunt",
    "a65Brute"
  ],
  "boss": "a65Boss",
  "raidBoss": "a65Raid",
  "elites": [
    "a65Brute",
    "a65Grunt",
    "a65Brute"
  ],
  "stats": {
    "a65Grunt": {
      "name": "Golem đền cổ",
      "hp": 1150,
      "speed": 1.5,
      "dmg": 89,
      "townDmg": 9,
      "green": 300,
      "weight": 5,
      "variant": "Đền cổ golem đá",
      "accent": "#37e08a"
    },
    "a65Brute": {
      "name": "Quái đá đền",
      "hp": 2185,
      "speed": 1.23,
      "dmg": 101,
      "townDmg": 12,
      "green": 460,
      "weight": 3,
      "variant": "Đền cổ golem đá",
      "accent": "#37e08a"
    },
    "a65Boss": {
      "name": "Boss Golem Đền Cổ",
      "hp": 19300,
      "speed": 0.82,
      "dmg": 305,
      "townDmg": 34,
      "green": 5400,
      "weight": 0,
      "variant": "Đền cổ golem đá",
      "accent": "#37e08a"
    },
    "a65Raid": {
      "name": "Boss Golem Đền Cổ (Raid)",
      "hp": 24200,
      "speed": 0.88,
      "dmg": 335,
      "townDmg": 34,
      "green": 7150,
      "weight": 0,
      "variant": "Đền cổ golem đá",
      "accent": "#37e08a"
    }
  }
};
