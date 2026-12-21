/* Quái Area 21-2 (Ga tàu nhện): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "21-2",
  "kinds": [
    "a21Grunt",
    "a21Brute"
  ],
  "boss": "a21Boss",
  "raidBoss": "a21Raid",
  "elites": [
    "a21Brute",
    "a21Grunt",
    "a21Brute"
  ],
  "stats": {
    "a21Grunt": {
      "name": "Nhện ga tàu",
      "hp": 446,
      "speed": 1.59,
      "dmg": 45,
      "townDmg": 9,
      "green": 124,
      "weight": 5,
      "variant": "Ga tàu nhện",
      "accent": "#e04a3a"
    },
    "a21Brute": {
      "name": "Nhện con",
      "hp": 847,
      "speed": 1.23,
      "dmg": 57,
      "townDmg": 12,
      "green": 196,
      "weight": 3,
      "variant": "Ga tàu nhện",
      "accent": "#e04a3a"
    },
    "a21Boss": {
      "name": "Boss Nhện Ga Tàu",
      "hp": 7860,
      "speed": 0.82,
      "dmg": 173,
      "townDmg": 34,
      "green": 2320,
      "weight": 0,
      "variant": "Ga tàu nhện",
      "accent": "#e04a3a"
    },
    "a21Raid": {
      "name": "Boss Nhện Ga Tàu (Raid)",
      "hp": 10120,
      "speed": 0.88,
      "dmg": 203,
      "townDmg": 34,
      "green": 3190,
      "weight": 0,
      "variant": "Ga tàu nhện",
      "accent": "#e04a3a"
    }
  }
};
