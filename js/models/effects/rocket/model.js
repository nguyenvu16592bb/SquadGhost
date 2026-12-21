/* Model hiệu ứng rocket dựng code riêng. */
export function buildEffectModel(helpers, opts = {}) {
  const e = helpers.fxRoot.createChild("Rocket");
  const bd = e.createChild("body"); const br = bd.addComponent(helpers.G.MeshRenderer);
  br.mesh = helpers.mesh("cyl"); br.setMaterial(helpers.mat("#5a6472", 0.6)); br.castShadows = false;
  bd.transform.setRotation(90, 0, 0); bd.transform.setScale(0.2, 0.62, 0.2);
  const hd = e.createChild("head"); const hr = hd.addComponent(helpers.G.MeshRenderer);
  hr.mesh = helpers.mesh("cone"); hr.setMaterial(helpers.mat("#e04a3a", 0.5, "#e04a3a")); hr.castShadows = false;
  hd.transform.setRotation(90, 0, 0); hd.transform.setPosition(0, 0, 0.44); hd.transform.setScale(0.22, 0.34, 0.22);
  return e;
}
