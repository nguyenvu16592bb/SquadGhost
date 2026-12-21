/* Registry model base — chỉ import/đăng ký, không chứa code dựng model. */
import { buildBaseModel as medbay } from "./medbay/model.js";
import { buildBaseModel as storage } from "./storage/model.js";
import { buildBaseModel as tower } from "./tower/model.js";
import { buildBaseModel as training } from "./training/model.js";
import { buildBaseModel as workshop } from "./workshop/model.js";
export const BASE_MODEL_BUILDERS = { "medbay": medbay, "storage": storage, "tower": tower, "training": training, "workshop": workshop };
