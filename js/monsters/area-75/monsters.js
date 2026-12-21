/* Quái Area 75-3 (Rừng khổng lồ tóc vàng): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "75-3",
  "kinds": [
    "a75Grunt",
    "a75Brute"
  ],
  "boss": "a75Boss",
  "raidBoss": "a75Raid",
  "elites": [
    "a75Brute",
    "a75Grunt",
    "a75Brute"
  ],
  "stats": {
    "a75Grunt": {
      "name": "Khổng lồ rừng",
      "hp": 1310,
      "speed": 1.5,
      "dmg": 99,
      "townDmg": 9,
      "green": 340,
      "weight": 5,
      "variant": "Rừng khổng lồ tóc vàng",
      "accent": "#ffd94d"
    },
    "a75Brute": {
      "name": "Quái cây rừng",
      "hp": 2489,
      "speed": 1.39,
      "dmg": 111,
      "townDmg": 12,
      "green": 520,
      "weight": 3,
      "variant": "Rừng khổng lồ tóc vàng",
      "accent": "#ffd94d"
    },
    "a75Boss": {
      "name": "Boss Nữ Khổng Lồ Rừng",
      "hp": 21900,
      "speed": 0.82,
      "dmg": 335,
      "townDmg": 34,
      "green": 6100,
      "weight": 0,
      "variant": "Rừng khổng lồ tóc vàng",
      "accent": "#ffd94d"
    },
    "a75Raid": {
      "name": "Boss Nữ Khổng Lồ Rừng (Raid)",
      "hp": 27400,
      "speed": 0.88,
      "dmg": 365,
      "townDmg": 34,
      "green": 8050,
      "weight": 0,
      "variant": "Rừng khổng lồ tóc vàng",
      "accent": "#ffd94d"
    }
  }
};
