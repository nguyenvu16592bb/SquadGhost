/* Quái Area 16-1 (Trạm vũ trụ robot): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "16-1",
  "kinds": [
    "a16Grunt",
    "a16Brute"
  ],
  "boss": "a16Boss",
  "raidBoss": "a16Raid",
  "elites": [
    "a16Brute",
    "a16Grunt",
    "a16Brute"
  ],
  "stats": {
    "a16Grunt": {
      "name": "Robot trạm",
      "hp": 366,
      "speed": 1.59,
      "dmg": 40,
      "townDmg": 9,
      "green": 104,
      "weight": 5,
      "variant": "Trạm vũ trụ robot",
      "accent": "#19d3ff"
    },
    "a16Brute": {
      "name": "Drone vũ trụ",
      "hp": 695,
      "speed": 1.15,
      "dmg": 52,
      "townDmg": 12,
      "green": 166,
      "weight": 3,
      "variant": "Trạm vũ trụ robot",
      "accent": "#19d3ff"
    },
    "a16Boss": {
      "name": "Boss Robot Trạm Trưởng",
      "hp": 6560,
      "speed": 0.82,
      "dmg": 158,
      "townDmg": 34,
      "green": 1970,
      "weight": 0,
      "variant": "Trạm vũ trụ robot",
      "accent": "#19d3ff"
    },
    "a16Raid": {
      "name": "Boss Robot Trạm Trưởng (Raid)",
      "hp": 8520,
      "speed": 0.88,
      "dmg": 188,
      "townDmg": 34,
      "green": 2740,
      "weight": 0,
      "variant": "Trạm vũ trụ robot",
      "accent": "#19d3ff"
    }
  }
};
