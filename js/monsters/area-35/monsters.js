/* Quái Area 35-3 (Nữ hoàng nhện tím): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "35-3",
  "kinds": [
    "a35Grunt",
    "a35Brute"
  ],
  "boss": "a35Boss",
  "raidBoss": "a35Raid",
  "elites": [
    "a35Brute",
    "a35Grunt",
    "a35Brute"
  ],
  "stats": {
    "a35Grunt": {
      "name": "Nhện tím",
      "hp": 670,
      "speed": 1.5,
      "dmg": 59,
      "townDmg": 9,
      "green": 180,
      "weight": 5,
      "variant": "Nữ hoàng nhện tím",
      "accent": "#c77dff"
    },
    "a35Brute": {
      "name": "Nhện vệ binh",
      "hp": 1273,
      "speed": 1.39,
      "dmg": 71,
      "townDmg": 12,
      "green": 280,
      "weight": 3,
      "variant": "Nữ hoàng nhện tím",
      "accent": "#c77dff"
    },
    "a35Boss": {
      "name": "NỮ HOÀNG NHỆN",
      "hp": 11500,
      "speed": 0.82,
      "dmg": 215,
      "townDmg": 34,
      "green": 3300,
      "weight": 0,
      "variant": "Nữ hoàng nhện tím",
      "accent": "#c77dff"
    },
    "a35Raid": {
      "name": "NỮ HOÀNG NHỆN (Raid)",
      "hp": 14600,
      "speed": 0.88,
      "dmg": 245,
      "townDmg": 34,
      "green": 4450,
      "weight": 0,
      "variant": "Nữ hoàng nhện tím",
      "accent": "#c77dff"
    }
  }
};
