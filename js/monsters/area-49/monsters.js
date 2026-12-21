/* Quái Area 49-1 (Bệnh viện bỏ hoang): danh sách/boss/chỉ số/wave riêng. Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "49-1",
  "kinds": [
    "a49Grunt",
    "a49Brute"
  ],
  "boss": "a49Boss",
  "raidBoss": "a49Raid",
  "elites": [
    "a49Brute",
    "a49Grunt",
    "a49Brute"
  ],
  "stats": {
    "a49Grunt": {
      "name": "Zombie bệnh viện",
      "hp": 894,
      "speed": 1.86,
      "dmg": 73,
      "townDmg": 9,
      "green": 236,
      "weight": 5,
      "variant": "Bệnh viện bỏ hoang",
      "accent": "#37c978"
    },
    "a49Brute": {
      "name": "Quái xe lăn",
      "hp": 1698,
      "speed": 1.23,
      "dmg": 85,
      "townDmg": 12,
      "green": 364,
      "weight": 3,
      "variant": "Bệnh viện bỏ hoang",
      "accent": "#37c978"
    },
    "a49Boss": {
      "name": "Boss Bác Sĩ Quái",
      "hp": 15140,
      "speed": 0.82,
      "dmg": 257,
      "townDmg": 34,
      "green": 4280,
      "weight": 0,
      "variant": "Bệnh viện bỏ hoang",
      "accent": "#37c978"
    },
    "a49Raid": {
      "name": "Boss Bác Sĩ Quái (Raid)",
      "hp": 19080,
      "speed": 0.88,
      "dmg": 287,
      "townDmg": 34,
      "green": 5710,
      "weight": 0,
      "variant": "Bệnh viện bỏ hoang",
      "accent": "#37c978"
    }
  }
};
