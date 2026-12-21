/* Quái Area 38-2 (Rừng xanh quái): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "38-2",
  "kinds": [
    "a38Grunt",
    "a38Brute"
  ],
  "boss": "a38Boss",
  "raidBoss": "a38Raid",
  "elites": [
    "a38Brute",
    "a38Grunt",
    "a38Brute"
  ],
  "stats": {
    "a38Grunt": {
      "name": "Quái rừng",
      "hp": 718,
      "speed": 1.77,
      "dmg": 62,
      "townDmg": 9,
      "green": 192,
      "weight": 5,
      "variant": "Rừng xanh quái",
      "accent": "#37c978"
    },
    "a38Brute": {
      "name": "Heo rừng quái",
      "hp": 1364,
      "speed": 1.31,
      "dmg": 74,
      "townDmg": 12,
      "green": 298,
      "weight": 3,
      "variant": "Rừng xanh quái",
      "accent": "#37c978"
    },
    "a38Boss": {
      "name": "Boss Chúa Rừng",
      "hp": 12280,
      "speed": 0.82,
      "dmg": 224,
      "townDmg": 34,
      "green": 3510,
      "weight": 0,
      "variant": "Rừng xanh quái",
      "accent": "#37c978"
    },
    "a38Raid": {
      "name": "Boss Chúa Rừng (Raid)",
      "hp": 15560,
      "speed": 0.88,
      "dmg": 254,
      "townDmg": 34,
      "green": 4720,
      "weight": 0,
      "variant": "Rừng xanh quái",
      "accent": "#37c978"
    }
  }
};
