/* Registry model pickups — chỉ import/đăng ký, không chứa code dựng model. */
import { buildPickupModel as armor } from "./armor/model.js";
import { buildPickupModel as chest } from "./chest/model.js";
import { buildPickupModel as coin } from "./coin/model.js";
import { buildPickupModel as gem } from "./gem/model.js";
import { buildPickupModel as potion } from "./potion/model.js";
import { buildPickupModel as weaponUp } from "./weapon-up/model.js";
export const PICKUP_MODEL_BUILDERS = { "armor": armor, "chest": chest, "coin": coin, "gem": gem, "potion": potion, "weapon-up": weaponUp };
