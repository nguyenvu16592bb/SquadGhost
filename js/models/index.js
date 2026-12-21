/* Registry tổng model — chỉ import/đăng ký các cây con, không chứa code dựng model. */
export { AGENT_MODEL_BUILDERS, AGENT_MODELS, buildAgentForId } from "./agents/index.js";
export { WEAPON_MODEL_BUILDERS } from "./weapons/index.js";
export { GEAR_MODEL_BUILDERS } from "./gear/index.js";
export { BASE_MODEL_BUILDERS } from "./base/index.js";
export { PICKUP_MODEL_BUILDERS } from "./pickups/index.js";
export { PROP_MODEL_BUILDERS } from "./props/index.js";
export { EFFECT_MODEL_BUILDERS } from "./effects/index.js";
export { SCENE_MODEL_BUILDERS } from "./scenes/index.js";
export { MONSTER_MODEL_BUILDERS, MONSTER_MODEL_VARIANTS, buildMonsterForArea } from "./monsters/index.js";
export { TEAMMATE_MODEL_BUILDERS, TEAMMATE_MODELS, buildTeammateForId } from "./teammates/index.js";
