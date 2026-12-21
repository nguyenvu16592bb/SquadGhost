/* Quái Area 105-1 (Kim tự tháp nhân sư). Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "105-1",
  "kinds": [
    "a105Grunt",
    "a105Brute"
  ],
  "boss": "a105Boss",
  "raidBoss": "a105Raid",
  "elites": [
    "a105Brute",
    "a105Grunt",
    "a105Brute"
  ],
  "stats": {
    "a105Grunt": {
      "name": "Nhân sư kim tự tháp",
      "hp": 1790,
      "speed": 1.6,
      "dmg": 129,
      "townDmg": 9,
      "green": 460,
      "weight": 5,
      "variant": "Kim tự tháp nhân sư",
      "accent": "#ffd94d"
    },
    "a105Brute": {
      "name": "Xác ướp vệ tháp",
      "hp": 3401,
      "speed": 1.25,
      "dmg": 141,
      "townDmg": 12,
      "green": 700,
      "weight": 3,
      "variant": "Kim tự tháp nhân sư",
      "accent": "#ffd94d"
    },
    "a105Boss": {
      "name": "Boss Nhân Sư Chúa",
      "hp": 29700,
      "speed": 0.82,
      "dmg": 425,
      "townDmg": 34,
      "green": 8200,
      "weight": 0,
      "variant": "Kim tự tháp nhân sư",
      "accent": "#ffd94d"
    },
    "a105Raid": {
      "name": "Boss Nhân Sư Chúa (Raid)",
      "hp": 37000,
      "speed": 0.88,
      "dmg": 455,
      "townDmg": 34,
      "green": 10750,
      "weight": 0,
      "variant": "Kim tự tháp nhân sư",
      "accent": "#ffd94d"
    }
  }
};
