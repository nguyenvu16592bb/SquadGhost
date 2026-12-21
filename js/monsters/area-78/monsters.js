/* Quái Area 78-2 (Quảng trường ogre béo): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "78-2",
  "kinds": [
    "a78Grunt",
    "a78Brute"
  ],
  "boss": "a78Boss",
  "raidBoss": "a78Raid",
  "elites": [
    "a78Brute",
    "a78Grunt",
    "a78Brute"
  ],
  "stats": {
    "a78Grunt": {
      "name": "Ogre quảng trường",
      "hp": 1358,
      "speed": 1.77,
      "dmg": 102,
      "townDmg": 9,
      "green": 352,
      "weight": 5,
      "variant": "Quảng trường ogre béo",
      "accent": "#8a5a33"
    },
    "a78Brute": {
      "name": "Quái chợ cổ",
      "hp": 2580,
      "speed": 1.31,
      "dmg": 114,
      "townDmg": 12,
      "green": 538,
      "weight": 3,
      "variant": "Quảng trường ogre béo",
      "accent": "#8a5a33"
    },
    "a78Boss": {
      "name": "Boss Ogre Béo",
      "hp": 22680,
      "speed": 0.82,
      "dmg": 344,
      "townDmg": 34,
      "green": 6310,
      "weight": 0,
      "variant": "Quảng trường ogre béo",
      "accent": "#8a5a33"
    },
    "a78Raid": {
      "name": "Boss Ogre Béo (Raid)",
      "hp": 28360,
      "speed": 0.88,
      "dmg": 374,
      "townDmg": 34,
      "green": 8320,
      "weight": 0,
      "variant": "Quảng trường ogre béo",
      "accent": "#8a5a33"
    }
  }
};
