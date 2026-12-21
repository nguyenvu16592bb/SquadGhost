/* Quái Area 54-2 (Căn cứ mặt trăng): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "54-2",
  "kinds": [
    "a54Grunt",
    "a54Brute"
  ],
  "boss": "a54Boss",
  "raidBoss": "a54Raid",
  "elites": [
    "a54Brute",
    "a54Grunt",
    "a54Brute"
  ],
  "stats": {
    "a54Grunt": {
      "name": "Robot mặt trăng",
      "hp": 974,
      "speed": 1.86,
      "dmg": 78,
      "townDmg": 9,
      "green": 256,
      "weight": 5,
      "variant": "Căn cứ mặt trăng",
      "accent": "#aee6ff"
    },
    "a54Brute": {
      "name": "Alien trăng",
      "hp": 1850,
      "speed": 1.31,
      "dmg": 90,
      "townDmg": 12,
      "green": 394,
      "weight": 3,
      "variant": "Căn cứ mặt trăng",
      "accent": "#aee6ff"
    },
    "a54Boss": {
      "name": "Boss Robot Mặt Trăng",
      "hp": 16440,
      "speed": 0.82,
      "dmg": 272,
      "townDmg": 34,
      "green": 4630,
      "weight": 0,
      "variant": "Căn cứ mặt trăng",
      "accent": "#aee6ff"
    },
    "a54Raid": {
      "name": "Boss Robot Mặt Trăng (Raid)",
      "hp": 20680,
      "speed": 0.88,
      "dmg": 302,
      "townDmg": 34,
      "green": 6160,
      "weight": 0,
      "variant": "Căn cứ mặt trăng",
      "accent": "#aee6ff"
    }
  }
};
