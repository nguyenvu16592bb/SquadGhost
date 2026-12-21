/* Quái Area 13-1 (Mái nhà quái mắt): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "13-1",
  "kinds": [
    "a13Grunt",
    "a13Brute"
  ],
  "boss": "a13Boss",
  "raidBoss": "a13Raid",
  "elites": [
    "a13Brute",
    "a13Grunt",
    "a13Brute"
  ],
  "stats": {
    "a13Grunt": {
      "name": "Quái mắt mái nhà",
      "hp": 318,
      "speed": 1.77,
      "dmg": 37,
      "townDmg": 9,
      "green": 92,
      "weight": 5,
      "variant": "Mái nhà quái mắt",
      "accent": "#19d3ff"
    },
    "a13Brute": {
      "name": "Quái ăng-ten",
      "hp": 604,
      "speed": 1.23,
      "dmg": 49,
      "townDmg": 12,
      "green": 148,
      "weight": 3,
      "variant": "Mái nhà quái mắt",
      "accent": "#19d3ff"
    },
    "a13Boss": {
      "name": "Boss Mắt Khổng Lồ",
      "hp": 5780,
      "speed": 0.82,
      "dmg": 149,
      "townDmg": 34,
      "green": 1760,
      "weight": 0,
      "variant": "Mái nhà quái mắt",
      "accent": "#19d3ff"
    },
    "a13Raid": {
      "name": "Boss Mắt Khổng Lồ (Raid)",
      "hp": 7560,
      "speed": 0.88,
      "dmg": 179,
      "townDmg": 34,
      "green": 2470,
      "weight": 0,
      "variant": "Mái nhà quái mắt",
      "accent": "#19d3ff"
    }
  }
};
