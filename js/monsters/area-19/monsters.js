/* Quái Area 19-1 (Sa mạc sâu cát): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "19-1",
  "kinds": [
    "a19Grunt",
    "a19Brute"
  ],
  "boss": "a19Boss",
  "raidBoss": "a19Raid",
  "elites": [
    "a19Brute",
    "a19Grunt",
    "a19Brute"
  ],
  "stats": {
    "a19Grunt": {
      "name": "Sâu cát con",
      "hp": 414,
      "speed": 1.86,
      "dmg": 43,
      "townDmg": 9,
      "green": 116,
      "weight": 5,
      "variant": "Sa mạc sâu cát",
      "accent": "#e04a3a"
    },
    "a19Brute": {
      "name": "Bọ sa mạc",
      "hp": 786,
      "speed": 1.39,
      "dmg": 55,
      "townDmg": 12,
      "green": 184,
      "weight": 3,
      "variant": "Sa mạc sâu cát",
      "accent": "#e04a3a"
    },
    "a19Boss": {
      "name": "Boss Sâu Cát Chúa",
      "hp": 7340,
      "speed": 0.82,
      "dmg": 167,
      "townDmg": 34,
      "green": 2180,
      "weight": 0,
      "variant": "Sa mạc sâu cát",
      "accent": "#e04a3a"
    },
    "a19Raid": {
      "name": "Boss Sâu Cát Chúa (Raid)",
      "hp": 9480,
      "speed": 0.88,
      "dmg": 197,
      "townDmg": 34,
      "green": 3010,
      "weight": 0,
      "variant": "Sa mạc sâu cát",
      "accent": "#e04a3a"
    }
  }
};
