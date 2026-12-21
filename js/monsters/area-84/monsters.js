/* Quái Area 84-4 (Đồng cỏ Boss khổng lồ): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "84-4",
  "kinds": [
    "a84Grunt",
    "a84Brute"
  ],
  "boss": "a84Boss",
  "raidBoss": "a84Raid",
  "elites": [
    "a84Brute",
    "a84Grunt",
    "a84Brute"
  ],
  "stats": {
    "a84Grunt": {
      "name": "Khổng lồ đồng cỏ",
      "hp": 1454,
      "speed": 1.86,
      "dmg": 108,
      "townDmg": 9,
      "green": 376,
      "weight": 5,
      "variant": "Đồng cỏ Boss khổng lồ",
      "accent": "#37c978"
    },
    "a84Brute": {
      "name": "Khổng lồ con cỏ",
      "hp": 2762,
      "speed": 1.15,
      "dmg": 120,
      "townDmg": 12,
      "green": 574,
      "weight": 3,
      "variant": "Đồng cỏ Boss khổng lồ",
      "accent": "#37c978"
    },
    "a84Boss": {
      "name": "BOSS KHỔNG LỒ ĐỒNG CỎ",
      "hp": 24240,
      "speed": 0.82,
      "dmg": 362,
      "townDmg": 34,
      "green": 6730,
      "weight": 0,
      "variant": "Đồng cỏ Boss khổng lồ",
      "accent": "#37c978"
    },
    "a84Raid": {
      "name": "BOSS KHỔNG LỒ ĐỒNG CỎ (Raid)",
      "hp": 30280,
      "speed": 0.88,
      "dmg": 392,
      "townDmg": 34,
      "green": 8860,
      "weight": 0,
      "variant": "Đồng cỏ Boss khổng lồ",
      "accent": "#37c978"
    }
  }
};
