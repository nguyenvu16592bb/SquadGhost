/* Quái Area 57-1 (Nghĩa trang ma): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "57-1",
  "kinds": [
    "a57Grunt",
    "a57Brute"
  ],
  "boss": "a57Boss",
  "raidBoss": "a57Raid",
  "elites": [
    "a57Brute",
    "a57Grunt",
    "a57Brute"
  ],
  "stats": {
    "a57Grunt": {
      "name": "Ma nghĩa trang",
      "hp": 1022,
      "speed": 1.68,
      "dmg": 81,
      "townDmg": 9,
      "green": 268,
      "weight": 5,
      "variant": "Nghĩa trang ma",
      "accent": "#c77dff"
    },
    "a57Brute": {
      "name": "Zombie mộ",
      "hp": 1941,
      "speed": 1.23,
      "dmg": 93,
      "townDmg": 12,
      "green": 412,
      "weight": 3,
      "variant": "Nghĩa trang ma",
      "accent": "#c77dff"
    },
    "a57Boss": {
      "name": "Boss Ma Chúa Nghĩa Trang",
      "hp": 17220,
      "speed": 0.82,
      "dmg": 281,
      "townDmg": 34,
      "green": 4840,
      "weight": 0,
      "variant": "Nghĩa trang ma",
      "accent": "#c77dff"
    },
    "a57Raid": {
      "name": "Boss Ma Chúa Nghĩa Trang (Raid)",
      "hp": 21640,
      "speed": 0.88,
      "dmg": 311,
      "townDmg": 34,
      "green": 6430,
      "weight": 0,
      "variant": "Nghĩa trang ma",
      "accent": "#c77dff"
    }
  }
};
