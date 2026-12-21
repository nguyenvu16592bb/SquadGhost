/* Quái Area 43-3 (Sa mạc cổ thành xác ướp): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "43-3",
  "kinds": [
    "a43Grunt",
    "a43Brute"
  ],
  "boss": "a43Boss",
  "raidBoss": "a43Raid",
  "elites": [
    "a43Brute",
    "a43Grunt",
    "a43Brute"
  ],
  "stats": {
    "a43Grunt": {
      "name": "Xác ướp",
      "hp": 798,
      "speed": 1.77,
      "dmg": 67,
      "townDmg": 9,
      "green": 212,
      "weight": 5,
      "variant": "Sa mạc cổ thành xác ướp",
      "accent": "#c9a86a"
    },
    "a43Brute": {
      "name": "Bọ hung quái",
      "hp": 1516,
      "speed": 1.39,
      "dmg": 79,
      "townDmg": 12,
      "green": 328,
      "weight": 3,
      "variant": "Sa mạc cổ thành xác ướp",
      "accent": "#c9a86a"
    },
    "a43Boss": {
      "name": "Boss Xác Ướp Chúa",
      "hp": 13580,
      "speed": 0.82,
      "dmg": 239,
      "townDmg": 34,
      "green": 3860,
      "weight": 0,
      "variant": "Sa mạc cổ thành xác ướp",
      "accent": "#c9a86a"
    },
    "a43Raid": {
      "name": "Boss Xác Ướp Chúa (Raid)",
      "hp": 17160,
      "speed": 0.88,
      "dmg": 269,
      "townDmg": 34,
      "green": 5170,
      "weight": 0,
      "variant": "Sa mạc cổ thành xác ướp",
      "accent": "#c9a86a"
    }
  }
};
