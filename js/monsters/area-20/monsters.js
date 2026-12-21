/* Quái Area 20-3 (Hang pha lê golem): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "20-3",
  "kinds": [
    "a20Grunt",
    "a20Brute"
  ],
  "boss": "a20Boss",
  "raidBoss": "a20Raid",
  "elites": [
    "a20Brute",
    "a20Grunt",
    "a20Brute"
  ],
  "stats": {
    "a20Grunt": {
      "name": "Golem pha lê",
      "hp": 430,
      "speed": 1.5,
      "dmg": 44,
      "townDmg": 9,
      "green": 120,
      "weight": 5,
      "variant": "Hang pha lê golem",
      "accent": "#c77dff"
    },
    "a20Brute": {
      "name": "Dơi pha lê",
      "hp": 817,
      "speed": 1.15,
      "dmg": 56,
      "townDmg": 12,
      "green": 190,
      "weight": 3,
      "variant": "Hang pha lê golem",
      "accent": "#c77dff"
    },
    "a20Boss": {
      "name": "Boss Golem Pha Lê",
      "hp": 7600,
      "speed": 0.82,
      "dmg": 170,
      "townDmg": 34,
      "green": 2250,
      "weight": 0,
      "variant": "Hang pha lê golem",
      "accent": "#c77dff"
    },
    "a20Raid": {
      "name": "Boss Golem Pha Lê (Raid)",
      "hp": 9800,
      "speed": 0.88,
      "dmg": 200,
      "townDmg": 34,
      "green": 3100,
      "weight": 0,
      "variant": "Hang pha lê golem",
      "accent": "#c77dff"
    }
  }
};
