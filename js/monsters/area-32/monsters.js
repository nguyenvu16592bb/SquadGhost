/* Quái Area 32-4 (Mall thang cuốn): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "32-4",
  "kinds": [
    "a32Grunt",
    "a32Brute"
  ],
  "boss": "a32Boss",
  "raidBoss": "a32Raid",
  "elites": [
    "a32Brute",
    "a32Grunt",
    "a32Brute"
  ],
  "stats": {
    "a32Grunt": {
      "name": "Robot mall",
      "hp": 622,
      "speed": 1.68,
      "dmg": 56,
      "townDmg": 9,
      "green": 168,
      "weight": 5,
      "variant": "Mall thang cuốn",
      "accent": "#19d3ff"
    },
    "a32Brute": {
      "name": "Ma-nơ-canh sống",
      "hp": 1181,
      "speed": 1.15,
      "dmg": 68,
      "townDmg": 12,
      "green": 262,
      "weight": 3,
      "variant": "Mall thang cuốn",
      "accent": "#19d3ff"
    },
    "a32Boss": {
      "name": "Boss Mech Mall",
      "hp": 10720,
      "speed": 0.82,
      "dmg": 206,
      "townDmg": 34,
      "green": 3090,
      "weight": 0,
      "variant": "Mall thang cuốn",
      "accent": "#19d3ff"
    },
    "a32Raid": {
      "name": "Boss Mech Mall (Raid)",
      "hp": 13640,
      "speed": 0.88,
      "dmg": 236,
      "townDmg": 34,
      "green": 4180,
      "weight": 0,
      "variant": "Mall thang cuốn",
      "accent": "#19d3ff"
    }
  }
};
