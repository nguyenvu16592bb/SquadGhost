/* Model hiệu ứng arrow dựng code riêng. */
export function buildEffectModel(helpers, opts = {}) {
  const e = helpers.fxRoot.createChild("Arrow");
  const shaft = e.createChild("shaft"); const sr = shaft.addComponent(helpers.G.MeshRenderer);
  sr.mesh = helpers.mesh("cyl"); sr.setMaterial(helpers.mat("#a06a3a", 0.8)); sr.castShadows = false;
  shaft.transform.setRotation(90, 0, 0); shaft.transform.setScale(0.045, 0.72, 0.045);
  const tip = e.createChild("tip"); const tr = tip.addComponent(helpers.G.MeshRenderer);
  tr.mesh = helpers.mesh("cone"); tr.setMaterial(helpers.mat("#e8eef5", 0.4)); tr.castShadows = false;
  tip.transform.setRotation(90, 0, 0); tip.transform.setPosition(0, 0, 0.45); tip.transform.setScale(0.11, 0.24, 0.11);
  const fin = e.createChild("fin"); const fr = fin.addComponent(helpers.G.MeshRenderer);
  fr.mesh = helpers.mesh("box"); fr.setMaterial(helpers.unlit(...helpers.hexRGB("#e04a3a"))); fr.castShadows = false;
  fin.transform.setPosition(0, 0, -0.36); fin.transform.setScale(0.02, 0.2, 0.16);
  return e;
}
