/* Registry model agent — chỉ import/đăng ký, không chứa code dựng model. */
import { buildAgentModel as blaze, AGENT_MODEL as blazeMeta } from "./blaze/model.js";
import { buildAgentModel as frost, AGENT_MODEL as frostMeta } from "./frost/model.js";
import { buildAgentModel as nova, AGENT_MODEL as novaMeta } from "./nova/model.js";
import { buildAgentModel as rex, AGENT_MODEL as rexMeta } from "./rex/model.js";
import { buildAgentModel as tank, AGENT_MODEL as tankMeta } from "./tank/model.js";
import { buildAgentModel as volt, AGENT_MODEL as voltMeta } from "./volt/model.js";
export const AGENT_MODEL_BUILDERS = { blaze, frost, nova, rex, tank, volt };
export const AGENT_MODELS = { blaze: blazeMeta, frost: frostMeta, nova: novaMeta, rex: rexMeta, tank: tankMeta, volt: voltMeta };
export function buildAgentForId(parent, opts, helpers) { const b = AGENT_MODEL_BUILDERS[opts.agent] || AGENT_MODEL_BUILDERS.rex; return b(parent, opts, helpers); }
