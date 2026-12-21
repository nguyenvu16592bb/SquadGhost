/* Quái Area 30-2 (Công trường robot): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "30-2",
  "kinds": [
    "a30Grunt",
    "a30Brute"
  ],
  "boss": "a30Boss",
  "raidBoss": "a30Raid",
  "elites": [
    "a30Brute",
    "a30Grunt",
    "a30Brute"
  ],
  "stats": {
    "a30Grunt": {
      "name": "Robot công trường",
      "hp": 590,
      "speed": 1.5,
      "dmg": 54,
      "townDmg": 9,
      "green": 160,
      "weight": 5,
      "variant": "Công trường robot",
      "accent": "#e0a52a"
    },
    "a30Brute": {
      "name": "Máy xúc quái",
      "hp": 1121,
      "speed": 1.31,
      "dmg": 66,
      "townDmg": 12,
      "green": 250,
      "weight": 3,
      "variant": "Công trường robot",
      "accent": "#e0a52a"
    },
    "a30Boss": {
      "name": "Boss Robot Cần Cẩu",
      "hp": 10200,
      "speed": 0.82,
      "dmg": 200,
      "townDmg": 34,
      "green": 2950,
      "weight": 0,
      "variant": "Công trường robot",
      "accent": "#e0a52a"
    },
    "a30Raid": {
      "name": "Boss Robot Cần Cẩu (Raid)",
      "hp": 13000,
      "speed": 0.88,
      "dmg": 230,
      "townDmg": 34,
      "green": 4000,
      "weight": 0,
      "variant": "Công trường robot",
      "accent": "#e0a52a"
    }
  }
};
