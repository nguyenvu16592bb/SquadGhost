/* Model bia phòng tập DPS dựng code riêng. */
export function buildSceneModel(parent, helpers) {
  const { part } = helpers;
  const e = parent.createChild("TrainingTarget");
  const body = e.createChild("Body");
  part(body, "cyl", "#6b4a2a", 0, 0.7, 0, 0.18, 1.4, 0.18);
  part(body, "cyl", "#ffffff", 0, 1.75, 0, 1.15, 0.16, 1.15, 90, 0, 0);
  part(body, "cyl", "#e04a3a", 0, 1.75, 0.1, 0.78, 0.18, 0.78, 90, 0, 0, "#e04a3a");
  part(body, "cyl", "#ffffff", 0, 1.75, 0.2, 0.42, 0.2, 0.42, 90, 0, 0);
  part(body, "sphLow", "#ffd94d", 0, 1.75, 0.32, 0.2, 0.2, 0.12, 0, 0, 0, "#ffd94d");
  const scale = 1.05; e.transform.setScale(scale, scale, scale);
  return { entity: e, body, head: body, legs: [], arms: [], scale, boss: false, variant: "bia tập", areaId: "training" };
}
