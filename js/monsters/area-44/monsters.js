/* Quái Area 44-4 (Lab alien chúa): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "44-4",
  "kinds": [
    "a44Grunt",
    "a44Brute"
  ],
  "boss": "a44Boss",
  "raidBoss": "a44Raid",
  "elites": [
    "a44Brute",
    "a44Grunt",
    "a44Brute"
  ],
  "stats": {
    "a44Grunt": {
      "name": "Alien vệ binh",
      "hp": 814,
      "speed": 1.86,
      "dmg": 68,
      "townDmg": 9,
      "green": 216,
      "weight": 5,
      "variant": "Lab alien chúa",
      "accent": "#c77dff"
    },
    "a44Brute": {
      "name": "Quái thí nghiệm",
      "hp": 1546,
      "speed": 1.15,
      "dmg": 80,
      "townDmg": 12,
      "green": 334,
      "weight": 3,
      "variant": "Lab alien chúa",
      "accent": "#c77dff"
    },
    "a44Boss": {
      "name": "Boss Alien Tối Cao",
      "hp": 13840,
      "speed": 0.82,
      "dmg": 242,
      "townDmg": 34,
      "green": 3930,
      "weight": 0,
      "variant": "Lab alien chúa",
      "accent": "#c77dff"
    },
    "a44Raid": {
      "name": "Boss Alien Tối Cao (Raid)",
      "hp": 17480,
      "speed": 0.88,
      "dmg": 272,
      "townDmg": 34,
      "green": 5260,
      "weight": 0,
      "variant": "Lab alien chúa",
      "accent": "#c77dff"
    }
  }
};
