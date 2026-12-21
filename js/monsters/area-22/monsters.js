/* Quái Area 22-1 (Nhà ma hồn ma): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "22-1",
  "kinds": [
    "a22Grunt",
    "a22Brute"
  ],
  "boss": "a22Boss",
  "raidBoss": "a22Raid",
  "elites": [
    "a22Brute",
    "a22Grunt",
    "a22Brute"
  ],
  "stats": {
    "a22Grunt": {
      "name": "Hồn ma",
      "hp": 462,
      "speed": 1.68,
      "dmg": 46,
      "townDmg": 9,
      "green": 128,
      "weight": 5,
      "variant": "Nhà ma hồn ma",
      "accent": "#aee6ff"
    },
    "a22Brute": {
      "name": "Quái nghĩa địa",
      "hp": 877,
      "speed": 1.31,
      "dmg": 58,
      "townDmg": 12,
      "green": 202,
      "weight": 3,
      "variant": "Nhà ma hồn ma",
      "accent": "#aee6ff"
    },
    "a22Boss": {
      "name": "Boss Ma Nữ Nhà Ma",
      "hp": 8120,
      "speed": 0.82,
      "dmg": 176,
      "townDmg": 34,
      "green": 2390,
      "weight": 0,
      "variant": "Nhà ma hồn ma",
      "accent": "#aee6ff"
    },
    "a22Raid": {
      "name": "Boss Ma Nữ Nhà Ma (Raid)",
      "hp": 10440,
      "speed": 0.88,
      "dmg": 206,
      "townDmg": 34,
      "green": 3280,
      "weight": 0,
      "variant": "Nhà ma hồn ma",
      "accent": "#aee6ff"
    }
  }
};
