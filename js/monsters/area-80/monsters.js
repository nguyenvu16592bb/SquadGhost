/* Quái Area 80-4 (Hang pha lê thú xương): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "80-4",
  "kinds": [
    "a80Grunt",
    "a80Brute"
  ],
  "boss": "a80Boss",
  "raidBoss": "a80Raid",
  "elites": [
    "a80Brute",
    "a80Grunt",
    "a80Brute"
  ],
  "stats": {
    "a80Grunt": {
      "name": "Thú xương pha lê",
      "hp": 1390,
      "speed": 1.5,
      "dmg": 104,
      "townDmg": 9,
      "green": 360,
      "weight": 5,
      "variant": "Hang pha lê thú xương",
      "accent": "#7fd4ff"
    },
    "a80Brute": {
      "name": "Quái hang xương",
      "hp": 2641,
      "speed": 1.15,
      "dmg": 116,
      "townDmg": 12,
      "green": 550,
      "weight": 3,
      "variant": "Hang pha lê thú xương",
      "accent": "#7fd4ff"
    },
    "a80Boss": {
      "name": "Boss Thú Xương Chúa",
      "hp": 23200,
      "speed": 0.82,
      "dmg": 350,
      "townDmg": 34,
      "green": 6450,
      "weight": 0,
      "variant": "Hang pha lê thú xương",
      "accent": "#7fd4ff"
    },
    "a80Raid": {
      "name": "Boss Thú Xương Chúa (Raid)",
      "hp": 29000,
      "speed": 0.88,
      "dmg": 380,
      "townDmg": 34,
      "green": 8500,
      "weight": 0,
      "variant": "Hang pha lê thú xương",
      "accent": "#7fd4ff"
    }
  }
};
