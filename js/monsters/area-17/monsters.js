/* Quái Area 17-2 (Đền rừng rắn thần): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "17-2",
  "kinds": [
    "a17Grunt",
    "a17Brute"
  ],
  "boss": "a17Boss",
  "raidBoss": "a17Raid",
  "elites": [
    "a17Brute",
    "a17Grunt",
    "a17Brute"
  ],
  "stats": {
    "a17Grunt": {
      "name": "Rắn đền rừng",
      "hp": 382,
      "speed": 1.68,
      "dmg": 41,
      "townDmg": 9,
      "green": 108,
      "weight": 5,
      "variant": "Đền rừng rắn thần",
      "accent": "#ffd94d"
    },
    "a17Brute": {
      "name": "Quái đá đền",
      "hp": 725,
      "speed": 1.23,
      "dmg": 53,
      "townDmg": 12,
      "green": 172,
      "weight": 3,
      "variant": "Đền rừng rắn thần",
      "accent": "#ffd94d"
    },
    "a17Boss": {
      "name": "Boss Rắn Thần",
      "hp": 6820,
      "speed": 0.82,
      "dmg": 161,
      "townDmg": 34,
      "green": 2040,
      "weight": 0,
      "variant": "Đền rừng rắn thần",
      "accent": "#ffd94d"
    },
    "a17Raid": {
      "name": "Boss Rắn Thần (Raid)",
      "hp": 8840,
      "speed": 0.88,
      "dmg": 191,
      "townDmg": 34,
      "green": 2830,
      "weight": 0,
      "variant": "Đền rừng rắn thần",
      "accent": "#ffd94d"
    }
  }
};
