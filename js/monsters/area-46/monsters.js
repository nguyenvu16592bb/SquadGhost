/* Quái Area 46-2 (Cảng cua biển): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "46-2",
  "kinds": [
    "a46Grunt",
    "a46Brute"
  ],
  "boss": "a46Boss",
  "raidBoss": "a46Raid",
  "elites": [
    "a46Brute",
    "a46Grunt",
    "a46Brute"
  ],
  "stats": {
    "a46Grunt": {
      "name": "Cua cảng",
      "hp": 846,
      "speed": 1.59,
      "dmg": 70,
      "townDmg": 9,
      "green": 224,
      "weight": 5,
      "variant": "Cảng cua biển",
      "accent": "#e07b2a"
    },
    "a46Brute": {
      "name": "Quái container",
      "hp": 1607,
      "speed": 1.31,
      "dmg": 82,
      "townDmg": 12,
      "green": 346,
      "weight": 3,
      "variant": "Cảng cua biển",
      "accent": "#e07b2a"
    },
    "a46Boss": {
      "name": "Boss Cua Cảng Chúa",
      "hp": 14360,
      "speed": 0.82,
      "dmg": 248,
      "townDmg": 34,
      "green": 4070,
      "weight": 0,
      "variant": "Cảng cua biển",
      "accent": "#e07b2a"
    },
    "a46Raid": {
      "name": "Boss Cua Cảng Chúa (Raid)",
      "hp": 18120,
      "speed": 0.88,
      "dmg": 278,
      "townDmg": 34,
      "green": 5440,
      "weight": 0,
      "variant": "Cảng cua biển",
      "accent": "#e07b2a"
    }
  }
};
