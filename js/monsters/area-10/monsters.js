/* Quái Area 10-3 (Đấu trường cầu đen): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "10-3",
  "kinds": [
    "a10Grunt",
    "a10Brute"
  ],
  "boss": "a10Boss",
  "raidBoss": "a10Raid",
  "elites": [
    "a10Brute",
    "a10Grunt",
    "a10Brute"
  ],
  "stats": {
    "a10Grunt": {
      "name": "Tín đồ cầu đen",
      "hp": 270,
      "speed": 1.5,
      "dmg": 34,
      "townDmg": 9,
      "green": 80,
      "weight": 5,
      "variant": "Đấu trường cầu đen",
      "accent": "#19d3ff"
    },
    "a10Brute": {
      "name": "Quái đấu trường",
      "hp": 513,
      "speed": 1.31,
      "dmg": 46,
      "townDmg": 12,
      "green": 130,
      "weight": 3,
      "variant": "Đấu trường cầu đen",
      "accent": "#19d3ff"
    },
    "a10Boss": {
      "name": "Boss Cầu Đen",
      "hp": 5000,
      "speed": 0.82,
      "dmg": 140,
      "townDmg": 34,
      "green": 1550,
      "weight": 0,
      "variant": "Đấu trường cầu đen",
      "accent": "#19d3ff"
    },
    "a10Raid": {
      "name": "Boss Cầu Đen (Raid)",
      "hp": 6600,
      "speed": 0.88,
      "dmg": 170,
      "townDmg": 34,
      "green": 2200,
      "weight": 0,
      "variant": "Đấu trường cầu đen",
      "accent": "#19d3ff"
    }
  }
};
