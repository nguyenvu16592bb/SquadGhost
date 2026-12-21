/* Quái Area 53-1 (Giàn khoan dầu): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "53-1",
  "kinds": [
    "a53Grunt",
    "a53Brute"
  ],
  "boss": "a53Boss",
  "raidBoss": "a53Raid",
  "elites": [
    "a53Brute",
    "a53Grunt",
    "a53Brute"
  ],
  "stats": {
    "a53Grunt": {
      "name": "Quái giàn khoan",
      "hp": 958,
      "speed": 1.77,
      "dmg": 77,
      "townDmg": 9,
      "green": 252,
      "weight": 5,
      "variant": "Giàn khoan dầu",
      "accent": "#e07b2a"
    },
    "a53Brute": {
      "name": "Cua dầu",
      "hp": 1820,
      "speed": 1.23,
      "dmg": 89,
      "townDmg": 12,
      "green": 388,
      "weight": 3,
      "variant": "Giàn khoan dầu",
      "accent": "#e07b2a"
    },
    "a53Boss": {
      "name": "Boss Quái Giàn Khoan",
      "hp": 16180,
      "speed": 0.82,
      "dmg": 269,
      "townDmg": 34,
      "green": 4560,
      "weight": 0,
      "variant": "Giàn khoan dầu",
      "accent": "#e07b2a"
    },
    "a53Raid": {
      "name": "Boss Quái Giàn Khoan (Raid)",
      "hp": 20360,
      "speed": 0.88,
      "dmg": 299,
      "townDmg": 34,
      "green": 6070,
      "weight": 0,
      "variant": "Giàn khoan dầu",
      "accent": "#e07b2a"
    }
  }
};
