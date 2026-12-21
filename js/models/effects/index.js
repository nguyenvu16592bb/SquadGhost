/* Registry model effects — chỉ import/đăng ký, không chứa code dựng model. */
import { buildEffectModel as arrow } from "./arrow/model.js";
import { buildEffectModel as bullet } from "./bullet/model.js";
import { buildEffectModel as burstParticle } from "./burst-particle/model.js";
import { buildEffectModel as explosion } from "./explosion/model.js";
import { buildEffectModel as explosive } from "./explosive/model.js";
import { buildEffectModel as flame } from "./flame/model.js";
import { buildEffectModel as frost } from "./frost/model.js";
import { buildEffectModel as heal } from "./heal/model.js";
import { buildEffectModel as meleeSlash } from "./melee-slash/model.js";
import { buildEffectModel as muzzleFlash } from "./muzzle-flash/model.js";
import { buildEffectModel as rocket } from "./rocket/model.js";
import { buildEffectModel as shell } from "./shell/model.js";
import { buildEffectModel as shield } from "./shield/model.js";
import { buildEffectModel as shockRing } from "./shock-ring/model.js";
import { buildEffectModel as skillFrostnova } from "./skill-frostnova/model.js";
import { buildEffectModel as sonic } from "./sonic/model.js";
export const EFFECT_MODEL_BUILDERS = { "arrow": arrow, "bullet": bullet, "burst-particle": burstParticle, "explosion": explosion, "explosive": explosive, "flame": flame, "frost": frost, "heal": heal, "melee-slash": meleeSlash, "muzzle-flash": muzzleFlash, "rocket": rocket, "shell": shell, "shield": shield, "shock-ring": shockRing, "skill-frostnova": skillFrostnova, "sonic": sonic };
