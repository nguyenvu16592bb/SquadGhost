/* Quái Area 55-3 (Thuộc địa sao Hỏa): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "55-3",
  "kinds": [
    "a55Grunt",
    "a55Brute"
  ],
  "boss": "a55Boss",
  "raidBoss": "a55Raid",
  "elites": [
    "a55Brute",
    "a55Grunt",
    "a55Brute"
  ],
  "stats": {
    "a55Grunt": {
      "name": "Alien sao Hỏa",
      "hp": 990,
      "speed": 1.5,
      "dmg": 79,
      "townDmg": 9,
      "green": 260,
      "weight": 5,
      "variant": "Thuộc địa sao Hỏa",
      "accent": "#ff7a1a"
    },
    "a55Brute": {
      "name": "Quái đá đỏ",
      "hp": 1881,
      "speed": 1.39,
      "dmg": 91,
      "townDmg": 12,
      "green": 400,
      "weight": 3,
      "variant": "Thuộc địa sao Hỏa",
      "accent": "#ff7a1a"
    },
    "a55Boss": {
      "name": "Boss Alien Sao Hỏa",
      "hp": 16700,
      "speed": 0.82,
      "dmg": 275,
      "townDmg": 34,
      "green": 4700,
      "weight": 0,
      "variant": "Thuộc địa sao Hỏa",
      "accent": "#ff7a1a"
    },
    "a55Raid": {
      "name": "Boss Alien Sao Hỏa (Raid)",
      "hp": 21000,
      "speed": 0.88,
      "dmg": 305,
      "townDmg": 34,
      "green": 6250,
      "weight": 0,
      "variant": "Thuộc địa sao Hỏa",
      "accent": "#ff7a1a"
    }
  }
};
