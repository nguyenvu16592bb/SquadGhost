/* Registry model đồng đội — chỉ import/đăng ký. */
import { buildTeammateModel as bao, TEAMMATE_MODEL as baoMeta } from "./bao/model.js";
import { buildTeammateModel as lien, TEAMMATE_MODEL as lienMeta } from "./lien/model.js";
import { buildTeammateModel as tam, TEAMMATE_MODEL as tamMeta } from "./tam/model.js";
import { buildTeammateModel as kiem, TEAMMATE_MODEL as kiemMeta } from "./kiem/model.js";
import { buildTeammateModel as yuki, TEAMMATE_MODEL as yukiMeta } from "./yuki/model.js";
export const TEAMMATE_MODEL_BUILDERS = { bao, lien, tam, kiem, yuki };
export const TEAMMATE_MODELS = { bao: baoMeta, lien: lienMeta, tam: tamMeta, kiem: kiemMeta, yuki: yukiMeta };
export function buildTeammateForId(parent, opts, helpers) { const b = TEAMMATE_MODEL_BUILDERS[opts.teammate] || TEAMMATE_MODEL_BUILDERS.bao; return b(parent, opts, helpers); }
