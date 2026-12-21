/* Registry model scenes — chỉ import/đăng ký, không chứa code dựng model. */
import { buildSceneModel as base } from "./base/model.js";
import { buildSceneModel as clanHall } from "./clan-hall/model.js";
import { buildSceneModel as home } from "./home/model.js";
import { buildSceneModel as shop } from "./shop/model.js";
import { buildSceneModel as training } from "./training/model.js";
export const SCENE_MODEL_BUILDERS = { "base": base, "clan-hall": clanHall, "home": home, "shop": shop, "training": training };
