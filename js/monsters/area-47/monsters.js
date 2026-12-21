/* Quái Area 47-3 (Đấu trường cầu đen chúa): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "47-3",
  "kinds": [
    "a47Grunt",
    "a47Brute"
  ],
  "boss": "a47Boss",
  "raidBoss": "a47Raid",
  "elites": [
    "a47Brute",
    "a47Grunt",
    "a47Brute"
  ],
  "stats": {
    "a47Grunt": {
      "name": "Tín đồ cầu đen",
      "hp": 862,
      "speed": 1.68,
      "dmg": 71,
      "townDmg": 9,
      "green": 228,
      "weight": 5,
      "variant": "Đấu trường cầu đen chúa",
      "accent": "#c77dff"
    },
    "a47Brute": {
      "name": "Quái vòng sáng",
      "hp": 1637,
      "speed": 1.39,
      "dmg": 83,
      "townDmg": 12,
      "green": 352,
      "weight": 3,
      "variant": "Đấu trường cầu đen chúa",
      "accent": "#c77dff"
    },
    "a47Boss": {
      "name": "Boss Cầu Đen Chúa",
      "hp": 14620,
      "speed": 0.82,
      "dmg": 251,
      "townDmg": 34,
      "green": 4140,
      "weight": 0,
      "variant": "Đấu trường cầu đen chúa",
      "accent": "#c77dff"
    },
    "a47Raid": {
      "name": "Boss Cầu Đen Chúa (Raid)",
      "hp": 18440,
      "speed": 0.88,
      "dmg": 281,
      "townDmg": 34,
      "green": 5530,
      "weight": 0,
      "variant": "Đấu trường cầu đen chúa",
      "accent": "#c77dff"
    }
  }
};
