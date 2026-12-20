import {
  BoxGeometry,
  CatmullRomCurve3,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  Shape,
  TubeGeometry,
  Vector3,
} from "three";

export type ArchitectWorldRig = {
  group: Group;
  portal: Group;
  lintel: Group;
  plinth: Group;
  setProgress: (progress: number, time: number) => void;
  getSpread: () => number;
  dispose: () => void;
};

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

type Point2 = [number, number];

export function createArchitectWorld(): ArchitectWorldRig {
  const group = new Group();
  group.name = "architectural-computational-world";

  const porcelain = new MeshPhysicalMaterial({ color: 0xd8d1c3, roughness: 0.62, metalness: 0.025, clearcoat: 0.08 });
  const mineral = new MeshPhysicalMaterial({ color: 0xaaa69c, roughness: 0.72, metalness: 0.04 });
  const graphite = new MeshPhysicalMaterial({ color: 0x282b2c, roughness: 0.52, metalness: 0.44 });
  const titanium = new MeshPhysicalMaterial({ color: 0x92999a, roughness: 0.38, metalness: 0.66 });
  const copper = new MeshPhysicalMaterial({ color: 0xb7754e, roughness: 0.36, metalness: 0.72, emissive: 0x251006, emissiveIntensity: 0.12 });
  const materials = [porcelain, mineral, graphite, titanium, copper];
  const geometries: (BoxGeometry | ExtrudeGeometry | TubeGeometry)[] = [];

  const add = (
    parent: Group,
    geometry: BoxGeometry | ExtrudeGeometry | TubeGeometry,
    material: MeshPhysicalMaterial,
    name: string,
    position: [number, number, number],
    rotation: [number, number, number] = [0, 0, 0],
  ) => {
    const mesh = new Mesh(geometry, material);
    mesh.name = name;
    mesh.position.set(...position);
    mesh.rotation.set(...rotation);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    geometries.push(geometry);
    return mesh;
  };

  // Folded, non-rectangular exhibition planes. Their silhouettes are deliberately
  // offset and leave the center open for the Architect rather than enclosing it.
  const foldedPanel = (parent: Group, name: string, outline: Point2[], depth: number, material: MeshPhysicalMaterial, position: [number, number, number], rotation: [number, number, number]) => {
    const shape = new Shape();
    shape.moveTo(...outline[0]);
    for (let index = 1; index < outline.length; index++) shape.lineTo(...outline[index]);
    shape.closePath();
    const geometry = new ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelSegments: 1,
      steps: 1,
      bevelSize: 0.035,
      bevelThickness: 0.025,
      curveSegments: 2,
    });
    geometry.computeVertexNormals();
    return add(parent, geometry, material, name, position, rotation);
  };

  const portal = new Group();
  portal.name = "folded-architectural-exhibition";
  portal.position.set(0.1, 0, -3.1);
  group.add(portal);

  // West: a tall folded mineral fin and a separate low, receding buttress.
  const westFin = foldedPanel(portal, "west-folded-porcelain-fin", [[0, -1.8], [0.42, -1.55], [0.72, -0.15], [0.36, 1.52], [-0.12, 1.94], [-0.04, 0.5]], 0.18, porcelain, [-4.15, 0.02, -0.5], [0.03, -0.11, -0.12]);
  const westButtress = foldedPanel(portal, "west-receding-mineral-buttress", [[0, -0.86], [1.55, -0.54], [1.12, 0.12], [0.34, 0.92], [-0.14, 0.62]], 0.24, mineral, [-4.35, -1.1, -1.15], [-0.12, 0.23, 0.16]);
  const westShadow = foldedPanel(portal, "west-graphite-shadow-reveal", [[0, -1.05], [0.28, -0.74], [0.5, 0.8], [0.1, 1.1], [-0.16, 0.2]], 0.12, graphite, [-3.62, 0.04, -0.12], [0.04, -0.2, -0.16]);

  // Keep the eastern canopy as a background architectural cue. The previous
  // 3.85-unit foreground-like plate read as a giant sail and eclipsed the
  // Architect; this folded cantilever is intentionally narrower and deeper in
  // the scene so the character remains the hero focal point.
  const eastCanopy = foldedPanel(portal, "east-cantilevered-porcelain-canopy", [[-0.68, -0.15], [-0.19, -0.02], [0.25, 0.045], [0.77, 0.34], [0.44, 0.27], [0.065, 0.14], [-0.61, 0.09]], 0.12, porcelain, [2.75, 1.75, -2.35], [0.06, -0.08, -0.11]);
  const eastBlade = foldedPanel(portal, "east-standing-mineral-blade", [[-0.25, -0.9], [0.02, -0.72], [0.18, -0.17], [0.30, 0.73], [0.02, 0.86], [-0.10, 0.13]], 0.12, mineral, [4.15, -0.10, -3.05], [0.02, 0.1, 0.08]);
  const eastKeel = foldedPanel(portal, "east-offset-graphite-keel", [[-0.84, -0.18], [0.7, -0.28], [1.04, 0.12], [0.1, 0.34], [-0.72, 0.22]], 0.18, graphite, [2.45, -1.22, -0.75], [0.03, 0.18, -0.05]);

  // Small material inlays follow panel edges without turning into repeated frames.
  const westTrace = new CatmullRomCurve3([
    new Vector3(-4.02, -1.25, -0.2), new Vector3(-3.82, -0.55, -0.17),
    new Vector3(-3.91, 0.2, -0.12), new Vector3(-3.7, 1.18, -0.1),
  ]);
  const westInlay = add(portal, new TubeGeometry(westTrace, 28, 0.018, 5, false), copper, "west-copper-fold-inlay", [0, 0, 0]);
  const eastTrace = new CatmullRomCurve3([
    new Vector3(2.28, 1.98, -2.14), new Vector3(2.52, 2.02, -2.14),
    new Vector3(2.87, 2.11, -2.14), new Vector3(3.26, 2.21, -2.48),
  ]);
  const eastInlay = add(portal, new TubeGeometry(eastTrace, 32, 0.02, 5, false), copper, "east-canopy-conductor", [0, 0, 0]);

  // A broken architectural datum grounds the character without reading as one
  // giant display slab. Independent footings, a narrow crossing and a rear
  // spine create foreground / midground / background parallax as the camera
  // advances through the exhibit.
  const plinth = new Group();
  plinth.name = "stratified-exhibition-datum";
  group.add(plinth);
  add(plinth, new BoxGeometry(0.9, 0.18, 0.84), graphite, "lower-graphite-datum", [-1.28, -1.48, -0.48], [0, -0.035, 0]);
  add(plinth, new BoxGeometry(0.74, 0.15, 0.72), graphite, "eastern-graphite-footing", [1.18, -1.48, -1.02], [0, 0.045, 0]);
  add(plinth, new BoxGeometry(0.52, 0.12, 0.52), mineral, "offset-mineral-display-shelf", [-0.12, -1.42, -1.24], [0, 0.035, 0]);
  add(plinth, new BoxGeometry(1.55, 0.075, 0.34), porcelain, "central-porcelain-step", [0.02, -1.32, -0.84], [0, -0.06, 0]);
  add(plinth, new BoxGeometry(1.12, 0.055, 0.09), titanium, "rear-bridge-datum", [0.05, -1.36, -1.78], [0, -0.025, 0]);
  add(plinth, new BoxGeometry(0.86, 0.022, 0.025), copper, "datum-copper-registration-line", [-0.94, -1.275, -0.62], [0, 0.035, 0]);

  // Folded side piers and a recessed return establish a traversable room.
  // Their overlapping planes create parallax without reading as scaffolding.
  const ribs = new Group();
  ribs.name = "folded-exhibition-piers";
  portal.add(ribs);
  foldedPanel(ribs, "foreground-west-folded-pier", [[-0.72, -1.9], [0.22, -1.62], [0.38, -0.35], [0.12, 0.92], [-0.38, 1.52], [-0.82, 1.28], [-0.58, 0.15]], 0.3, graphite, [-3.08, -0.04, -1.55], [0.025, -0.16, -0.045]);
  foldedPanel(ribs, "recessed-west-mineral-return", [[-0.24, -1.45], [0.55, -1.22], [0.48, -0.12], [0.08, 0.82], [-0.34, 1.04], [-0.12, 0.06]], 0.22, mineral, [-2.35, -0.02, -3.78], [0.015, 0.12, 0.025]);
  foldedPanel(ribs, "midground-east-porcelain-pier", [[-0.42, -1.65], [0.35, -1.48], [0.58, -0.22], [0.18, 0.88], [-0.12, 1.5], [-0.55, 1.22], [-0.28, 0.08]], 0.28, porcelain, [2.9, -0.02, -2.62], [0.02, 0.14, 0.045]);
  foldedPanel(ribs, "deep-east-graphite-return", [[-0.48, -1.72], [0.28, -1.5], [0.62, -0.18], [0.32, 1.48], [-0.22, 1.75], [-0.64, 0.4]], 0.34, graphite, [3.72, 0.02, -5.35], [0.01, -0.12, -0.025]);
  foldedPanel(ribs, "receding-gallery-backplane", [[-1.15, -0.62], [-0.35, -0.38], [0.42, 0.18], [1.18, 0.46], [0.62, 0.5], [-0.24, 0.1], [-1.05, -0.08]], 0.2, mineral, [0.08, -1.48, -5.65], [0.02, -0.04, 0.015]);

  // A distant, asymmetrical pair of masses creates depth without forming a portal.
  const farArchitecture = new Group();
  farArchitecture.name = "distant-offset-architecture";
  group.add(farArchitecture);
  // Separate rear fins frame the space without the previous uninterrupted
  // diagonal slab, which cut through the title and made the avatar look pasted
  // over a single polygon.
  const rearGraphiteFin = foldedPanel(farArchitecture, "rear-east-graphite-fin",
    [[-0.58, -2.8], [0.08, -2.46], [0.42, -0.55], [0.63, 1.82], [0.18, 3.12], [-0.48, 2.62], [-0.16, 0.42]],
    0.34, graphite, [4.72, 0.08, -7.8], [0.015, -0.12, -0.045]);
  const rearEastCutawayCanopy = foldedPanel(farArchitecture, "rear-east-cutaway-canopy",
    [[-1.55, -0.18], [-0.62, 0.02], [0.3, 0.2], [1.72, 0.94], [0.86, 0.83], [-0.18, 0.48], [-1.42, 0.34]],
    0.32, mineral, [2.12, 2.42, -8.25], [0.02, -0.08, -0.085]);
  const westIvoryPlane = foldedPanel(farArchitecture, "west-ivory-atrium-plane",
    [[-1.9, -3.1], [-0.7, -2.6], [0.42, -0.45], [0.18, 1.6], [-0.75, 3.35], [-1.5, 3.7], [-1.15, 1.25]],
    0.34, mineral, [-5.1, -0.03, -6.3], [0.02, 0.12, -0.035]);

  // Continuous copper route threads through the exhibition as a system signal.
  const signalGroup = new Group();
  signalGroup.name = "copper-system-route";
  group.add(signalGroup);
  const requestPath = new CatmullRomCurve3([
    new Vector3(-3.35, -1.02, 0.28), new Vector3(-2.28, -0.78, -0.15),
    new Vector3(-1.42, -0.94, -0.7), new Vector3(-0.35, -0.7, -1.18),
    new Vector3(0.48, -0.25, -1.82), new Vector3(1.42, 0.14, -2.28),
    new Vector3(2.3, 0.78, -2.86),
  ]);
  const route = add(signalGroup, new TubeGeometry(requestPath, 72, 0.022, 5, false), copper, "continuous-request-conductor", [0, 0, 0]);

  const lintel = new Group();
  lintel.name = "suspended-computational-artifacts";
  lintel.position.set(0.05, 1.64, -4.15);
  group.add(lintel);
  // Irregular suspended plates read as an exhibit, not a beam-and-frame ceiling.
  foldedPanel(lintel, "suspended-folded-mineral-sample", [[-1.55, -0.2], [-1.02, -0.08], [-0.42, 0.08], [0.34, 0.22], [1.42, 0.32], [0.94, 0.37], [0.12, 0.31], [-0.78, 0.16]], 0.24, mineral, [0, 0, 0], [0, 0, -0.025]);
  const modules: Mesh[] = [];
  for (let index = 0; index < 4; index++) {
    const sample = add(lintel, new BoxGeometry(0.3, 0.09, 0.22), index === 1 ? copper : index % 2 ? porcelain : titanium,
      `suspended-computational-sample-${index + 1}`, [-0.4 + index * 0.27, -0.17, 0.13], [0, 0, (index - 1.5) * 0.06]);
    modules.push(sample);
  }

  const layers: Group[] = [];
  for (let index = 0; index < 3; index++) {
    const layer = new Group();
    layer.name = `revealed-system-stratum-${index + 1}`;
    layer.position.set(index === 1 ? 0.38 : -0.32, -0.62 - index * 0.32, -1.8 - index * 1.05);
    group.add(layer);
    foldedPanel(layer, `system-stratum-surface-${index + 1}`,
      [[-1.35, -0.06], [-0.72, -0.13], [0.12, 0.04], [1.26, 0.22], [0.62, 0.29], [-0.65, 0.12]],
      0.08, index === 1 ? porcelain : graphite, [0, 0, 0], [0, 0, index % 2 ? -0.04 : 0.035]);
    add(layer, new BoxGeometry(0.58, 0.026, 0.05), index === 1 ? copper : titanium, `stratum-trace-${index + 1}`, [0.14, 0.07, 0.12]);
    layers.push(layer);
  }

  const setProgress = (progress: number, time: number) => {
    const p = clamp(progress);
    const approach = smooth((p - 0.08) / 0.2);
    const logicReveal = smooth((p - 0.22) / 0.05) * (1 - smooth((p - 0.35) / 0.06));
    const reveal = smooth((p - 0.31) / 0.12);
    const forge = smooth((p - 0.49) / 0.13);
    const gallery = smooth((p - 0.63) / 0.18);
    const returnToHorizon = smooth((p - 0.91) / 0.09);
    // Keep the opening's typographic negative space clean. The west masses
    // stay out of Origin's copy field and enter as the visitor approaches the
    // software architecture chapter.
    const originReveal = smooth((p - 0.065) / 0.12);
    const architectureReveal = smooth((p - 0.31) / 0.12);
    westFin.visible = architectureReveal > 0.015;
    westButtress.visible = architectureReveal > 0.015;
    westShadow.visible = architectureReveal > 0.015;
    westIvoryPlane.visible = architectureReveal > 0.015;
    // The opening has to read as one sculpture in one room. Keep the broad
    // architectural cutaway in the distance and let the closer folded pieces
    // arrive with Origin, instead of framing the avatar like decorative wings.
    // Let one cantilever and its standing blade establish a real place in the
    // opening. The previous opening hid every architectural form, so the
    // character read like a cutout on an empty floor. These two masses persist
    // into Origin, carrying the space through the first transition.
    // Keep a few authored 3D masses present in the opening so the photograph
    // reads as atmosphere inside a built environment, not a backdrop plate
    // behind a cutout. Their scroll transforms carry the same architecture
    // into Origin before the closer west-side cutaway arrives.
    eastCanopy.visible = true;
    eastBlade.visible = true;
    eastKeel.visible = true;
    westInlay.visible = architectureReveal > 0.015;
    eastInlay.visible = true;
    eastCanopy.rotation.z = -0.11 - originReveal * 0.035 + Math.sin(time * 0.22) * 0.003;
    eastBlade.rotation.z = 0.08 + originReveal * 0.025;
    eastKeel.rotation.z = -0.05 + originReveal * 0.018;

  portal.position.set(0.1 + Math.sin(p * Math.PI * 2) * 0.12, Math.sin(time * 0.28) * 0.012, -4.25 - approach * 1.35 + gallery * 0.42 + returnToHorizon * 0.85);
    // Clear the Origin exhibit before the Logic copy/graph arrive. Previously
    // its pale blade and copper run crossed the mobile paragraph during the
    // shared scroll handoff.
    // Hold the large folded portal out of the opening composition. It enters
    // with the Origin transition instead of framing the avatar as two cropped
    // wall slabs on first paint.
    // Keep a single readable character in Origin. The previous portal and its
    // duplicate folded fins entered directly behind the copy, producing a
    // ghosted pile of panels. The architecture now arrives with the systems
    // chapter, where its layers have a clear narrative role.
    portal.visible = p > 0.30 && p < 0.84 && logicReveal < 0.1;
    portal.rotation.set(0.015 * Math.sin(p * Math.PI), (p - 0.15) * 0.24 + Math.sin(time * 0.16) * 0.008, forge * 0.035 - gallery * 0.045);
    portal.scale.setScalar(1 + approach * 0.09 - returnToHorizon * 0.05);
    // The staggered ribs track the portal, but their depth offsets create
    // distinct parallax as the scene progresses and reverses deterministically.
    ribs.position.x = Math.sin(p * Math.PI * 2) * 0.045;
    ribs.rotation.y = -0.025 + p * 0.055;

    const spread = smooth((p - 0.24) / 0.2);
    // Keep the opening's suspended canopy and rear fin in the same visual
    // cluster as the Architect. Their prior right-shifted placement read as
    // unrelated floating props instead of one authored gallery space.
    farArchitecture.position.x = -0.62 - spread * 0.24 + returnToHorizon * 0.16;
    farArchitecture.rotation.y = -0.06 + p * 0.1;
    farArchitecture.scale.setScalar(0.62 + smooth((p - 0.02) / 0.1) * 0.38 - logicReveal * 0.76);
    // The rear structures begin as quiet silhouettes, gain scale on approach,
    // and clear away before the final horizon composition.
    farArchitecture.visible = p < 0.055 || (p > 0.34 && p < 0.84);
    // Keep the distant cuts from reading as disconnected blades behind the
    // arrival portrait. They join the environment during the first camera move.
    rearGraphiteFin.visible = p < 0.055 || (p > 0.3 && p < 0.84);
    rearEastCutawayCanopy.visible = p < 0.055 || (p > 0.3 && p < 0.84);
    plinth.visible = p > 0.22 && p < 0.84;
    plinth.position.y = -0.12 * reveal + 0.08 * gallery;
    plinth.rotation.y = p * 0.045;
    lintel.visible = p > 0.3 && p < 0.84 && logicReveal < 0.2;
    ribs.visible = p > 0.3 && p < 0.84;
    lintel.position.y = 1.64 + reveal * 0.18 - gallery * 0.24 + Math.sin(time * 0.3) * 0.008;
    lintel.rotation.z = -0.04 - forge * 0.045 + gallery * 0.03;
    modules.forEach((module, index) => {
      module.position.y = -0.17 + reveal * (index % 2 ? 0.055 : -0.035) + Math.sin(time * 0.36 + index) * 0.008;
      module.rotation.z = (index - 1.5) * 0.06 + forge * (index % 2 ? 0.08 : -0.08);
    });

    layers.forEach((layer, index) => {
      const stagger = smooth((p - (0.34 + index * 0.035)) / 0.11);
      // Hold these service strata until the camera exits the algorithm chapter;
      // exposing them at 23.5% stacked their plates over the readable BFS scene
      // before the architecture story had begun.
      layer.visible = p > 0.34 + index * 0.035 && p < 0.72;
      layer.position.x = (index === 1 ? 0.38 : -0.32) + stagger * (index - 1) * 0.46 - gallery * (index - 1) * 0.18;
      layer.position.y = -0.62 - index * 0.32 + stagger * (index - 1) * 0.18 + forge * (index % 2 ? 0.12 : -0.1);
      layer.rotation.z = (index - 1) * 0.025 + forge * (index % 2 ? 0.06 : -0.06);
    });

    route.visible = p > 0.34 && p < 0.64 && logicReveal < 0.2;
    signalGroup.scale.setScalar(0.9 + reveal * 0.1);
    group.rotation.y = Math.sin(p * Math.PI * 2) * 0.025;
  };

  return {
    group,
    portal,
    lintel,
    plinth,
    setProgress,
    getSpread: () => clamp((Math.abs(portal.position.x) + Math.abs(farArchitecture.position.x)) / 0.6),
    dispose() {
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
    },
  };
}
