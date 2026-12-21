/* Quái Area 37-1 (Phố cũ chó mắt đỏ): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "37-1",
  "kinds": [
    "a37Grunt",
    "a37Brute"
  ],
  "boss": "a37Boss",
  "raidBoss": "a37Raid",
  "elites": [
    "a37Brute",
    "a37Grunt",
    "a37Brute"
  ],
  "stats": {
    "a37Grunt": {
      "name": "Chó mắt đỏ",
      "hp": 702,
      "speed": 1.68,
      "dmg": 61,
      "townDmg": 9,
      "green": 188,
      "weight": 5,
      "variant": "Phố cũ chó mắt đỏ",
      "accent": "#ff3b30"
    },
    "a37Brute": {
      "name": "Quái phố cũ",
      "hp": 1333,
      "speed": 1.23,
      "dmg": 73,
      "townDmg": 12,
      "green": 292,
      "weight": 3,
      "variant": "Phố cũ chó mắt đỏ",
      "accent": "#ff3b30"
    },
    "a37Boss": {
      "name": "Boss Chó Đầu Đàn",
      "hp": 12020,
      "speed": 0.82,
      "dmg": 221,
      "townDmg": 34,
      "green": 3440,
      "weight": 0,
      "variant": "Phố cũ chó mắt đỏ",
      "accent": "#ff3b30"
    },
    "a37Raid": {
      "name": "Boss Chó Đầu Đàn (Raid)",
      "hp": 15240,
      "speed": 0.88,
      "dmg": 251,
      "townDmg": 34,
      "green": 4630,
      "weight": 0,
      "variant": "Phố cũ chó mắt đỏ",
      "accent": "#ff3b30"
    }
  }
};
