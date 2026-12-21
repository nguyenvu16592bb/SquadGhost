/* Quái Area 25-1 (Vườn hoa quái): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "25-1",
  "kinds": [
    "a25Grunt",
    "a25Brute"
  ],
  "boss": "a25Boss",
  "raidBoss": "a25Raid",
  "elites": [
    "a25Brute",
    "a25Grunt",
    "a25Brute"
  ],
  "stats": {
    "a25Grunt": {
      "name": "Quái hoa",
      "hp": 510,
      "speed": 1.5,
      "dmg": 49,
      "townDmg": 9,
      "green": 140,
      "weight": 5,
      "variant": "Vườn hoa quái",
      "accent": "#ff4d9d"
    },
    "a25Brute": {
      "name": "Ong vườn",
      "hp": 969,
      "speed": 1.23,
      "dmg": 61,
      "townDmg": 12,
      "green": 220,
      "weight": 3,
      "variant": "Vườn hoa quái",
      "accent": "#ff4d9d"
    },
    "a25Boss": {
      "name": "Boss Hoa Ăn Thịt",
      "hp": 8900,
      "speed": 0.82,
      "dmg": 185,
      "townDmg": 34,
      "green": 2600,
      "weight": 0,
      "variant": "Vườn hoa quái",
      "accent": "#ff4d9d"
    },
    "a25Raid": {
      "name": "Boss Hoa Ăn Thịt (Raid)",
      "hp": 11400,
      "speed": 0.88,
      "dmg": 215,
      "townDmg": 34,
      "green": 3550,
      "weight": 0,
      "variant": "Vườn hoa quái",
      "accent": "#ff4d9d"
    }
  }
};
