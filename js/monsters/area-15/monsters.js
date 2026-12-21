/* Quái Area 15-3 (Tàu biển cua khổng lồ): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "15-3",
  "kinds": [
    "a15Grunt",
    "a15Brute"
  ],
  "boss": "a15Boss",
  "raidBoss": "a15Raid",
  "elites": [
    "a15Brute",
    "a15Grunt",
    "a15Brute"
  ],
  "stats": {
    "a15Grunt": {
      "name": "Cua tàu biển",
      "hp": 350,
      "speed": 1.5,
      "dmg": 39,
      "townDmg": 9,
      "green": 100,
      "weight": 5,
      "variant": "Tàu biển cua khổng lồ",
      "accent": "#ff7a1a"
    },
    "a15Brute": {
      "name": "Quái boong tàu",
      "hp": 665,
      "speed": 1.39,
      "dmg": 51,
      "townDmg": 12,
      "green": 160,
      "weight": 3,
      "variant": "Tàu biển cua khổng lồ",
      "accent": "#ff7a1a"
    },
    "a15Boss": {
      "name": "Boss Cua Khổng Lồ",
      "hp": 6300,
      "speed": 0.82,
      "dmg": 155,
      "townDmg": 34,
      "green": 1900,
      "weight": 0,
      "variant": "Tàu biển cua khổng lồ",
      "accent": "#ff7a1a"
    },
    "a15Raid": {
      "name": "Boss Cua Khổng Lồ (Raid)",
      "hp": 8200,
      "speed": 0.88,
      "dmg": 185,
      "townDmg": 34,
      "green": 2650,
      "weight": 0,
      "variant": "Tàu biển cua khổng lồ",
      "accent": "#ff7a1a"
    }
  }
};
