/* Quái Area 74-2 (Phố cổ khổng lồ bò): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "74-2",
  "kinds": [
    "a74Grunt",
    "a74Brute"
  ],
  "boss": "a74Boss",
  "raidBoss": "a74Raid",
  "elites": [
    "a74Brute",
    "a74Grunt",
    "a74Brute"
  ],
  "stats": {
    "a74Grunt": {
      "name": "Khổng lồ bò phố cổ",
      "hp": 1294,
      "speed": 1.86,
      "dmg": 98,
      "townDmg": 9,
      "green": 336,
      "weight": 5,
      "variant": "Phố cổ khổng lồ bò",
      "accent": "#8a5a33"
    },
    "a74Brute": {
      "name": "Quái phố cổ",
      "hp": 2458,
      "speed": 1.31,
      "dmg": 110,
      "townDmg": 12,
      "green": 514,
      "weight": 3,
      "variant": "Phố cổ khổng lồ bò",
      "accent": "#8a5a33"
    },
    "a74Boss": {
      "name": "Boss Khổng Lồ Bò",
      "hp": 21640,
      "speed": 0.82,
      "dmg": 332,
      "townDmg": 34,
      "green": 6030,
      "weight": 0,
      "variant": "Phố cổ khổng lồ bò",
      "accent": "#8a5a33"
    },
    "a74Raid": {
      "name": "Boss Khổng Lồ Bò (Raid)",
      "hp": 27080,
      "speed": 0.88,
      "dmg": 362,
      "townDmg": 34,
      "green": 7960,
      "weight": 0,
      "variant": "Phố cổ khổng lồ bò",
      "accent": "#8a5a33"
    }
  }
};
