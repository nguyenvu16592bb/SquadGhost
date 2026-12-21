/* Quái Area 60-4 (Cảng cướp biển): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "60-4",
  "kinds": [
    "a60Grunt",
    "a60Brute"
  ],
  "boss": "a60Boss",
  "raidBoss": "a60Raid",
  "elites": [
    "a60Brute",
    "a60Grunt",
    "a60Brute"
  ],
  "stats": {
    "a60Grunt": {
      "name": "Quái cướp biển",
      "hp": 1070,
      "speed": 1.5,
      "dmg": 84,
      "townDmg": 9,
      "green": 280,
      "weight": 5,
      "variant": "Cảng cướp biển",
      "accent": "#ffd94d"
    },
    "a60Brute": {
      "name": "Cua cướp biển",
      "hp": 2033,
      "speed": 1.15,
      "dmg": 96,
      "townDmg": 12,
      "green": 430,
      "weight": 3,
      "variant": "Cảng cướp biển",
      "accent": "#ffd94d"
    },
    "a60Boss": {
      "name": "Boss Thuyền Trưởng Quái",
      "hp": 18000,
      "speed": 0.82,
      "dmg": 290,
      "townDmg": 34,
      "green": 5050,
      "weight": 0,
      "variant": "Cảng cướp biển",
      "accent": "#ffd94d"
    },
    "a60Raid": {
      "name": "Boss Thuyền Trưởng Quái (Raid)",
      "hp": 22600,
      "speed": 0.88,
      "dmg": 320,
      "townDmg": 34,
      "green": 6700,
      "weight": 0,
      "variant": "Cảng cướp biển",
      "accent": "#ffd94d"
    }
  }
};
