/* Quái Area 12-4 (Đấu trường Boss tím): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "12-4",
  "kinds": [
    "a12Grunt",
    "a12Brute"
  ],
  "boss": "a12Boss",
  "raidBoss": "a12Raid",
  "elites": [
    "a12Brute",
    "a12Grunt",
    "a12Brute"
  ],
  "stats": {
    "a12Grunt": {
      "name": "Quái tím",
      "hp": 302,
      "speed": 1.68,
      "dmg": 36,
      "townDmg": 9,
      "green": 88,
      "weight": 5,
      "variant": "Đấu trường Boss tím",
      "accent": "#c77dff"
    },
    "a12Brute": {
      "name": "Vệ binh Boss",
      "hp": 573,
      "speed": 1.15,
      "dmg": 48,
      "townDmg": 12,
      "green": 142,
      "weight": 3,
      "variant": "Đấu trường Boss tím",
      "accent": "#c77dff"
    },
    "a12Boss": {
      "name": "BOSS TÍM",
      "hp": 5520,
      "speed": 0.82,
      "dmg": 146,
      "townDmg": 34,
      "green": 1690,
      "weight": 0,
      "variant": "Đấu trường Boss tím",
      "accent": "#c77dff"
    },
    "a12Raid": {
      "name": "BOSS TÍM (Raid)",
      "hp": 7240,
      "speed": 0.88,
      "dmg": 176,
      "townDmg": 34,
      "green": 2380,
      "weight": 0,
      "variant": "Đấu trường Boss tím",
      "accent": "#c77dff"
    }
  }
};
