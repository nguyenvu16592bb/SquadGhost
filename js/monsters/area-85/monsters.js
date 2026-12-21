/* Quái Area 85-1 (Hội chợ đêm hề nhện). Server đọc cùng file này. */
export const MONSTERS = {
  "areaId": "85-1",
  "kinds": [
    "a85Grunt",
    "a85Brute"
  ],
  "boss": "a85Boss",
  "raidBoss": "a85Raid",
  "elites": [
    "a85Brute",
    "a85Grunt",
    "a85Brute"
  ],
  "stats": {
    "a85Grunt": {
      "name": "Hề nhện hội chợ",
      "hp": 1470,
      "speed": 1.6,
      "dmg": 109,
      "townDmg": 9,
      "green": 380,
      "weight": 5,
      "variant": "Hội chợ đêm hề nhện",
      "accent": "#ff4d6d"
    },
    "a85Brute": {
      "name": "Quái đu quay đêm",
      "hp": 2793,
      "speed": 1.25,
      "dmg": 121,
      "townDmg": 12,
      "green": 580,
      "weight": 3,
      "variant": "Hội chợ đêm hề nhện",
      "accent": "#ff4d6d"
    },
    "a85Boss": {
      "name": "Boss Hề Nhện Chúa",
      "hp": 24500,
      "speed": 0.82,
      "dmg": 365,
      "townDmg": 34,
      "green": 6800,
      "weight": 0,
      "variant": "Hội chợ đêm hề nhện",
      "accent": "#ff4d6d"
    },
    "a85Raid": {
      "name": "Boss Hề Nhện Chúa (Raid)",
      "hp": 30600,
      "speed": 0.88,
      "dmg": 395,
      "townDmg": 34,
      "green": 8950,
      "weight": 0,
      "variant": "Hội chợ đêm hề nhện",
      "accent": "#ff4d6d"
    }
  }
};
