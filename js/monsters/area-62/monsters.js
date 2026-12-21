/* Quái Area 62-2 (Hangar ong khổng lồ): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "62-2",
  "kinds": [
    "a62Grunt",
    "a62Brute"
  ],
  "boss": "a62Boss",
  "raidBoss": "a62Raid",
  "elites": [
    "a62Brute",
    "a62Grunt",
    "a62Brute"
  ],
  "stats": {
    "a62Grunt": {
      "name": "Ong khổng lồ",
      "hp": 1102,
      "speed": 1.68,
      "dmg": 86,
      "townDmg": 9,
      "green": 288,
      "weight": 5,
      "variant": "Hangar ong khổng lồ",
      "accent": "#3a3230"
    },
    "a62Brute": {
      "name": "Ong thợ quái",
      "hp": 2093,
      "speed": 1.31,
      "dmg": 98,
      "townDmg": 12,
      "green": 442,
      "weight": 3,
      "variant": "Hangar ong khổng lồ",
      "accent": "#3a3230"
    },
    "a62Boss": {
      "name": "Boss Ong Chúa",
      "hp": 18520,
      "speed": 0.82,
      "dmg": 296,
      "townDmg": 34,
      "green": 5190,
      "weight": 0,
      "variant": "Hangar ong khổng lồ",
      "accent": "#3a3230"
    },
    "a62Raid": {
      "name": "Boss Ong Chúa (Raid)",
      "hp": 23240,
      "speed": 0.88,
      "dmg": 326,
      "townDmg": 34,
      "green": 6880,
      "weight": 0,
      "variant": "Hangar ong khổng lồ",
      "accent": "#3a3230"
    }
  }
};
