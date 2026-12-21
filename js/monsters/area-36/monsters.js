/* Quái Area 36-4 (Căn cứ quân sự): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "36-4",
  "kinds": [
    "a36Grunt",
    "a36Brute"
  ],
  "boss": "a36Boss",
  "raidBoss": "a36Raid",
  "elites": [
    "a36Brute",
    "a36Grunt",
    "a36Brute"
  ],
  "stats": {
    "a36Grunt": {
      "name": "Robot quân sự",
      "hp": 686,
      "speed": 1.59,
      "dmg": 60,
      "townDmg": 9,
      "green": 184,
      "weight": 5,
      "variant": "Căn cứ quân sự",
      "accent": "#ffd94d"
    },
    "a36Brute": {
      "name": "Quái xe bọc thép",
      "hp": 1303,
      "speed": 1.15,
      "dmg": 72,
      "townDmg": 12,
      "green": 286,
      "weight": 3,
      "variant": "Căn cứ quân sự",
      "accent": "#ffd94d"
    },
    "a36Boss": {
      "name": "Boss Xe Tăng Quái",
      "hp": 11760,
      "speed": 0.82,
      "dmg": 218,
      "townDmg": 34,
      "green": 3370,
      "weight": 0,
      "variant": "Căn cứ quân sự",
      "accent": "#ffd94d"
    },
    "a36Raid": {
      "name": "Boss Xe Tăng Quái (Raid)",
      "hp": 14920,
      "speed": 0.88,
      "dmg": 248,
      "townDmg": 34,
      "green": 4540,
      "weight": 0,
      "variant": "Căn cứ quân sự",
      "accent": "#ffd94d"
    }
  }
};
