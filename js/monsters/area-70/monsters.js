/* Quái Area 70-2 (Bảo tàng khủng long sống): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "70-2",
  "kinds": [
    "a70Grunt",
    "a70Brute"
  ],
  "boss": "a70Boss",
  "raidBoss": "a70Raid",
  "elites": [
    "a70Brute",
    "a70Grunt",
    "a70Brute"
  ],
  "stats": {
    "a70Grunt": {
      "name": "Khủng long bảo tàng",
      "hp": 1230,
      "speed": 1.5,
      "dmg": 94,
      "townDmg": 9,
      "green": 320,
      "weight": 5,
      "variant": "Bảo tàng khủng long sống",
      "accent": "#c9a86a"
    },
    "a70Brute": {
      "name": "Quái xương hóa thạch",
      "hp": 2337,
      "speed": 1.31,
      "dmg": 106,
      "townDmg": 12,
      "green": 490,
      "weight": 3,
      "variant": "Bảo tàng khủng long sống",
      "accent": "#c9a86a"
    },
    "a70Boss": {
      "name": "Boss Khủng Long Bảo Tàng",
      "hp": 20600,
      "speed": 0.82,
      "dmg": 320,
      "townDmg": 34,
      "green": 5750,
      "weight": 0,
      "variant": "Bảo tàng khủng long sống",
      "accent": "#c9a86a"
    },
    "a70Raid": {
      "name": "Boss Khủng Long Bảo Tàng (Raid)",
      "hp": 25800,
      "speed": 0.88,
      "dmg": 350,
      "townDmg": 34,
      "green": 7600,
      "weight": 0,
      "variant": "Bảo tàng khủng long sống",
      "accent": "#c9a86a"
    }
  }
};
