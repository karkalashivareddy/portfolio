import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export type ArchitectRigV20 = {
  group: THREE.Group;
  leftArm: THREE.Group;
  setState: (progress: number, time: number) => void;
  setInspectionLighting: (amount: number) => void;
  getShellSeparation: () => number;
  getSignalProgress: () => number;
  dispose: () => void;
};

const clamp = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

/** Original low-profile inspection instrument built from connected, articulated assemblies. */
export function createArchitectRigV20(): ArchitectRigV20 {
  const root = new THREE.Group();
  root.name = "architect-v20-low-profile-inspection-instrument";
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();

  const ceramic = new THREE.MeshPhysicalMaterial({ color: 0xd5cec1, roughness: 0.31, metalness: 0.08, clearcoat: 0.62, clearcoatRoughness: 0.2 });
  const ceramicShade = new THREE.MeshPhysicalMaterial({ color: 0x858887, roughness: 0.38, metalness: 0.24, clearcoat: 0.38 });
  const graphite = new THREE.MeshPhysicalMaterial({ color: 0x292d2f, roughness: 0.4, metalness: 0.55, clearcoat: 0.16 });
  const cassette = new THREE.MeshPhysicalMaterial({ color: 0x171a1b, roughness: 0.29, metalness: 0.48, clearcoat: 0.22 });
  const titanium = new THREE.MeshPhysicalMaterial({ color: 0x9ba4a9, roughness: 0.26, metalness: 0.78, clearcoat: 0.18 });
  const titaniumDark = new THREE.MeshPhysicalMaterial({ color: 0x555d61, roughness: 0.34, metalness: 0.74 });
  const copper = new THREE.MeshPhysicalMaterial({ color: 0xb86d49, roughness: 0.3, metalness: 0.72, emissive: new THREE.Color(0x2b1007), emissiveIntensity: 0.2 });
  const indicator = new THREE.MeshStandardMaterial({ color: 0xe7a078, roughness: 0.32, metalness: 0.12, emissive: new THREE.Color(0x8d3e1d), emissiveIntensity: 0.55 });
  const inspectionPalette = [graphite, cassette, titaniumDark, ceramicShade].map((material) => ({
    material,
    base: material.color.clone(),
    lifted: material.color.clone().lerp(new THREE.Color(0xd0c8b9), material === cassette ? 0.34 : 0.22),
  }));
  [ceramic, ceramicShade, graphite, cassette, titanium, titaniumDark, copper, indicator].forEach((material) => materials.add(material));

  const add = <T extends THREE.Object3D>(parent: THREE.Object3D, object: T, name: string) => {
    object.name = name;
    parent.add(object);
    return object;
  };
  const mesh = <T extends THREE.BufferGeometry>(
    parent: THREE.Object3D,
    geometry: T,
    surface: THREE.Material,
    name: string,
    position: [number, number, number] = [0, 0, 0],
    rotation: [number, number, number] = [0, 0, 0],
  ) => {
    geometries.add(geometry);
    const object = new THREE.Mesh(geometry, surface);
    object.position.set(...position);
    object.rotation.set(...rotation);
    object.castShadow = true;
    object.receiveShadow = true;
    return add(parent, object, name);
  };
  const shellShape = (outline: Array<[number, number]>, surface: THREE.Material, depth: number, name: string, parent: THREE.Object3D, position: [number, number, number]) => {
    const shape = new THREE.Shape();
    outline.forEach(([x, y], index) => index === 0 ? shape.moveTo(x, y) : shape.lineTo(x, y));
    shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSegments: 7, steps: 1, bevelSize: 0.065, bevelThickness: 0.055, curveSegments: 8 });
    geometry.computeVertexNormals();
    return mesh(parent, geometry, surface, name, position);
  };
  const hinge = (parent: THREE.Object3D, name: string, position: [number, number, number], radius: number, surface = titaniumDark) =>
    mesh(parent, new THREE.CylinderGeometry(radius, radius, 0.16, 20), surface, name, position, [Math.PI / 2, 0, 0]);
  const beam = (parent: THREE.Object3D, name: string, from: THREE.Vector3, to: THREE.Vector3, width: number, height: number, depth: number, surface: THREE.Material) => {
    const delta = new THREE.Vector3().subVectors(to, from);
    const object = mesh(parent, new THREE.BoxGeometry(width, height, depth), surface, name);
    object.position.copy(from).add(to).multiplyScalar(0.5);
    object.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), delta.normalize());
    return object;
  };
  const addTrace = (parent: THREE.Object3D, name: string, points: Array<[number, number, number]>, surface = copper, radius = 0.012) => {
    const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)));
    return mesh(parent, new THREE.TubeGeometry(curve, 24, radius, 6, false), surface, name);
  };

  const foundation = add(root, new THREE.Group(), "low-grounded-foundation");
  const datumShape = new THREE.Shape();
  [[-1.23,-.47],[-1.04,-.74],[.82,-.74],[1.2,-.48],[1.04,.49],[.78,.68],[-.86,.6],[-1.18,.28]].forEach(([x,y], index) => index === 0 ? datumShape.moveTo(x,y) : datumShape.lineTo(x,y));
  datumShape.closePath();
  const datumGeometry = new THREE.ExtrudeGeometry(datumShape, { depth: .17, bevelEnabled: true, bevelSegments: 7, bevelSize: .04, bevelThickness: .035, curveSegments: 8 });
  datumGeometry.computeVertexNormals();
  mesh(foundation, datumGeometry, graphite, "asymmetric-machined-datum-with-clipped-corners", [0, -.84, 0], [Math.PI / 2, 0, 0]);
  mesh(foundation, new THREE.BoxGeometry(1.78, 0.018, 0.035), copper, "recessed-front-data-conductor", [0.05, -0.841, 0.63]);
  for (const x of [-0.94, 0.94]) {
    for (const z of [-0.5, 0.5]) {
      mesh(foundation, new THREE.CylinderGeometry(0.1, 0.12, 0.12, 18), titaniumDark, `damped-foot-${x}-${z}`, [x, -1.065, z]);
      mesh(foundation, new THREE.CylinderGeometry(0.05, 0.05, 0.04, 14), graphite, `foot-isolator-${x}-${z}`, [x, -1.14, z]);
    }
  }
  for (const x of [-0.64, 0.64]) for (const z of [-0.43, 0.43]) {
    mesh(foundation, new THREE.CylinderGeometry(0.075, 0.095, 0.24, 18), titaniumDark, `cassette-damping-post-${x}-${z}`, [x, -0.735, z]);
  }

  const lowerAssembly = add(root, new THREE.Group(), "compute-cassette-and-underframe");
  lowerAssembly.position.set(0, -0.11, 0);
  mesh(lowerAssembly, new THREE.BoxGeometry(1.72, 0.08, 0.12), graphite, "single-cassette-load-crossbar", [0, -0.48, -0.05]);
  shellShape(
    [[-0.86, -0.24], [-0.71, -0.39], [0.51, -0.39], [0.83, -0.18], [0.75, 0.3], [0.48, 0.44], [-0.59, 0.4], [-0.84, 0.18]],
    cassette, 0.72, "beveled-graphite-compute-cassette", lowerAssembly, [0, 0.08, -0.38],
  );
  mesh(lowerAssembly, new RoundedBoxGeometry(1.42, 0.48, 0.055, 4, .035), graphite, "cassette-front-plate-with-machined-radius", [0, 0.11, 0.395]);
  const servicePanel = mesh(lowerAssembly, new RoundedBoxGeometry(0.92, 0.24, 0.045, 3, .02), cassette, "cassette-recessed-service-panel", [0.08, 0.13, 0.435]);
  for (const x of [-.62,.62]) for (const y of [-.16,.16]) {
    mesh(lowerAssembly, new THREE.CylinderGeometry(.018,.018,.015,16), titanium, `cassette-fastener-${x}-${y}`, [x,y+.11,.429], [Math.PI/2,0,0]);
  }
  for (let index = 0; index < 7; index++) {
    const x = -0.29 + index * 0.1;
    mesh(lowerAssembly, new THREE.BoxGeometry(0.026, 0.16, 0.025), index === 3 ? copper : titaniumDark, `cassette-cooling-channel-${index + 1}`, [x, 0.12, 0.456]);
  }
  mesh(lowerAssembly, new THREE.BoxGeometry(0.2, 0.045, 0.03), indicator, "single-runtime-state-indicator", [0.55, 0.12, 0.457]);
  for (const x of [-0.5, 0.5]) {
    hinge(lowerAssembly, `cassette-axle-${x}`, [x, 0.05, 0.01], 0.13);
    mesh(lowerAssembly, new THREE.CylinderGeometry(0.035, 0.035, 0.028, 14), copper, `hinge-pin-${x}`, [x, 0.05, 0.103], [Math.PI / 2, 0, 0]);
  }
  const dataRoute = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.62, -0.2, 0.4),
    new THREE.Vector3(-0.42, 0.28, 0.4),
    new THREE.Vector3(0.25, 0.32, 0.4),
    new THREE.Vector3(0.55, 0.2, 0.4),
  ]);
  addTrace(lowerAssembly, "one-internal-copper-data-route", dataRoute.getPoints(24).map((point) => [point.x, point.y, point.z] as [number, number, number]), copper, 0.014);
  const dataPulse = mesh(lowerAssembly, new THREE.SphereGeometry(0.064, 18, 12), indicator, "scroll-driven-runtime-inspection-pulse");
  dataPulse.visible = false;

  const leftShell = add(lowerAssembly, new THREE.Group(), "port-articulated-porcelain-carapace");
  leftShell.position.set(-0.5, 0.28, 0.02);
  // One broad, asymmetric mantle now bridges the compute bay into a single
  // recognizable shell. It follows the left hinge; the smaller starboard leaf
  // remains offset, so the instrument reads as a machine rather than a pair of
  // detached plates when closed and when the cover opens for inspection.
  shellShape([[-1.0, -0.2], [-0.79, -0.38], [-0.18, -0.34], [0.46, -0.16], [0.67, 0.08], [0.42, 0.36], [-0.04, 0.62], [-0.5, 0.78], [-0.86, 0.48]], ceramic, 0.24, "single-asymmetric-folded-porcelain-mantle", leftShell, [0, 0, -0.1]);
  shellShape([[-0.72, -0.17], [-0.38, -0.2], [0.35, 0.0], [0.16, 0.25], [-0.28, 0.48], [-0.59, 0.49]], ceramicShade, 0.025, "mantle-recessed-inner-panel", leftShell, [0, 0, 0.13]);
  addTrace(leftShell, "mantle-recessed-copper-conductor", [[-0.86, 0.02, 0.18], [-0.62, 0.32, 0.18], [-0.32, 0.51, 0.18], [0.05, 0.44, 0.18], [0.48, 0.15, 0.18]], copper, 0.011);

  const rightShell = add(lowerAssembly, new THREE.Group(), "starboard-articulated-porcelain-carapace");
  rightShell.position.set(0.76, 0.2, -0.05);
  rightShell.rotation.z = -0.14;
  rightShell.rotation.y = -0.34;
  rightShell.scale.set(0.68, 0.78, 0.82);
  shellShape([[0.08, -0.18], [0.42, -0.17], [0.63, 0.03], [0.51, 0.4], [0.3, 0.55], [0.06, 0.42], [-0.03, 0.1]], ceramicShade, 0.2, "starboard-offset-shell-leaf", rightShell, [0, 0, -0.14]);
  shellShape([[0.22, -0.1], [0.42, 0.04], [0.37, 0.35], [0.18, 0.42], [0.1, 0.18]], ceramic, 0.025, "starboard-shell-inset", rightShell, [0, 0, 0.08]);
  addTrace(rightShell, "starboard-shell-copper-inlay", [[0.09, 0.25, 0.12], [0.27, 0.49, 0.12], [0.49, 0.42, 0.12], [0.61, 0.16, 0.12]], copper, 0.009);

  const spine = add(lowerAssembly, new THREE.Group(), "revealed-computational-spine");
  spine.position.set(-0.02, 0.04, 0.02);
  for (let index = 0; index < 6; index++) {
    const y = -0.2 + index * 0.12;
    mesh(spine, new THREE.BoxGeometry(0.06, 0.045, 0.58), index === 2 ? copper : titaniumDark, `stacked-runtime-bus-${index + 1}`, [0.03, y, 0.01]);
  }
  mesh(spine, new THREE.BoxGeometry(0.16, 0.52, 0.1), cassette, "central-process-core", [0.02, 0.08, -0.06]);
  mesh(spine, new THREE.BoxGeometry(0.025, 0.46, 0.025), copper, "exposed-spine-conductor", [-0.08, 0.08, 0.0]);

  const armBase = add(lowerAssembly, new THREE.Group(), "inspection-arm-pivot");
  armBase.position.set(-0.82, 0.3, 0.26);
  hinge(armBase, "inspection-shoulder-axle", [0, 0, 0], 0.13, titaniumDark);
  const upperArm = add(armBase, new THREE.Group(), "inspection-upper-link");
  upperArm.position.set(-0.03, 0.01, 0);
  beam(upperArm, "machined-titanium-upper-beam", new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.46, 0.18, 0), 0.46, 0.11, 0.13, titanium);
  mesh(upperArm, new THREE.BoxGeometry(0.32, 0.025, 0.025), copper, "upper-link-signal-inlay", [-0.27, 0.065, 0.078], [0, 0, -0.37]);
  const elbow = add(upperArm, new THREE.Group(), "inspection-elbow-pivot");
  elbow.position.set(-0.44, 0.17, 0);
  hinge(elbow, "elbow-titanium-pin", [0, 0, 0], 0.085, titanium);
  const forearm = add(elbow, new THREE.Group(), "inspection-forearm-link");
  forearm.position.set(-0.03, 0, 0);
  beam(forearm, "graphite-probe-forearm", new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.36, -0.12, 0.025), 0.36, 0.075, 0.095, graphite);
  const probe = add(forearm, new THREE.Group(), "recessed-measurement-probe");
  probe.position.set(-0.36, -0.12, 0.025);
  mesh(probe, new THREE.CylinderGeometry(0.065, 0.08, 0.14, 18), titaniumDark, "probe-housing", [0, 0, 0], [0, 0, Math.PI / 2]);
  mesh(probe, new THREE.CylinderGeometry(0.022, 0.022, 0.1, 12), copper, "probe-contact-pin", [-0.105, 0, 0], [0, 0, Math.PI / 2]);
  mesh(probe, new THREE.SphereGeometry(0.035, 12, 10), indicator, "probe-contact-status", [-0.17, 0, 0]);

  const stabilizer = add(lowerAssembly, new THREE.Group(), "linked-deck-stabilizer");
  stabilizer.position.set(0.72, -0.28, -0.34);
  hinge(stabilizer, "stabilizer-root-joint", [0, 0, 0], 0.075, titaniumDark);
  beam(stabilizer, "stabilizer-titanium-link", new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.35, -0.1, 0), 0.35, 0.06, 0.07, titanium);
  hinge(stabilizer, "stabilizer-contact-joint", [0.35, -0.1, 0], 0.052, copper);
  beam(stabilizer, "stabilizer-ground-foot", new THREE.Vector3(0.35, -0.1, 0), new THREE.Vector3(0.43, -0.42, 0.02), 0.26, 0.06, 0.08, graphite);

  // A second, shorter inspection linkage gives the instrument a new asymmetry
  // and a readable side profile. Both links share real pivots; this is the
  // calibration arm that swings out during the Runtime inspection chapter.
  const calibrationPivot = add(lowerAssembly, new THREE.Group(), "starboard-calibration-arm-pivot");
  calibrationPivot.position.set(0.72, 0.26, -0.18);
  hinge(calibrationPivot, "calibration-shoulder-pin", [0, 0, 0], 0.09, titaniumDark);
  const calibrationLink = add(calibrationPivot, new THREE.Group(), "starboard-calibration-link");
  beam(calibrationLink, "brushed-titanium-calibration-beam", new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.44, 0.24, 0), 0.36, 0.095, 0.12, titanium);
  const calibrationElbow = add(calibrationLink, new THREE.Group(), "calibration-elbow-pivot");
  calibrationElbow.position.set(0.43, 0.235, 0);
  hinge(calibrationElbow, "calibration-elbow-pin", [0, 0, 0], 0.065, copper);
  beam(calibrationElbow, "graphite-calibration-probe-link", new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.08, -0.31, 0.02), 0.24, 0.07, 0.085, graphite);
  mesh(calibrationElbow, new RoundedBoxGeometry(0.2, 0.13, 0.12, 3, 0.025), cassette, "recessed-calibration-head", [0.09, -0.32, 0.02]);
  mesh(calibrationElbow, new THREE.BoxGeometry(0.09, 0.018, 0.014), indicator, "calibration-head-signal-aperture", [0.11, -0.32, 0.087]);

  const initial = {
    leftX: leftShell.position.x,
    rightX: rightShell.position.x,
    leftZ: leftShell.rotation.z,
    rightZ: rightShell.rotation.z,
    armZ: upperArm.rotation.z,
    elbowZ: elbow.rotation.z,
    forearmZ: forearm.rotation.z,
    stabilizerZ: stabilizer.rotation.z,
    calibrationZ: calibrationPivot.rotation.z,
    calibrationElbowZ: calibrationElbow.rotation.z,
    servicePanelZ: servicePanel.position.z,
    servicePanelX: servicePanel.rotation.x,
  };
  let separation = 0;
  let signalProgress = 0;
  const setState = (progress: number, _time: number) => {
    void _time;
    const p = clamp(progress);
    const origin = smooth((p - 0.08) / 0.12) * (1 - smooth((p - 0.23) / 0.1));
    const logic = smooth((p - 0.22) / 0.1) * (1 - smooth((p - 0.38) / 0.1));
    const runtime = smooth((p - 0.36) / 0.1) * (1 - smooth((p - 0.56) / 0.12));
    const forge = smooth((p - 0.52) / 0.11) * (1 - smooth((p - 0.7) / 0.1));
    const dock = smooth((p - 0.7) / 0.12);
    // Each carapace remains connected to its pivot and returns to its closed
    // datum at the end. The former additive close term pushed both leaves past
    // neutral, which made Beyond look like an unintended reverse opening.
    const open = 0.015 + (origin * 0.2 + runtime * 0.62 + forge * 0.48) * (1 - dock);
    // The two carapace leaves open away from their pinned edges. Their small
    // angular movement and matched translation preserve the linked silhouette
    // while exposing the cassette, instead of making the shell look detached.
    leftShell.position.x = initial.leftX - open * 0.43;
    rightShell.position.x = initial.rightX + open * 0.5;
    leftShell.rotation.z = initial.leftZ - open * 0.48;
    rightShell.rotation.z = initial.rightZ + open * 0.4;
    // The recessed front plate slides out only during Runtime inspection, so
    // the physical motion corresponds to exposing the compute cassette.
    const service = smooth((p - 0.37) / 0.1) * (1 - smooth((p - 0.57) / 0.1));
    servicePanel.position.z = initial.servicePanelZ + service * 0.24;
    servicePanel.rotation.x = initial.servicePanelX + service * 0.1;
    const settle = smooth((p - 0.86) / 0.14);
    upperArm.rotation.z = initial.armZ + origin * 0.05 - logic * 0.22 + runtime * 0.08 - forge * 0.15 + settle * 0.12;
    elbow.rotation.z = initial.elbowZ + logic * 0.35 + runtime * 0.12 - forge * 0.42 - dock * 0.08;
    forearm.rotation.z = initial.forearmZ - logic * 0.18 + runtime * 0.22 + forge * 0.31 + dock * 0.12;
    stabilizer.rotation.z = initial.stabilizerZ + runtime * 0.08 - settle * 0.06;
    calibrationPivot.rotation.z = initial.calibrationZ - origin * 0.12 + runtime * 0.42 - forge * 0.16 - dock * 0.14;
    calibrationElbow.rotation.z = initial.calibrationElbowZ + runtime * 0.22 - forge * 0.18;
    const traceActive = smooth((p - 0.22) / 0.075) * (1 - smooth((p - 0.525) / 0.075));
    signalProgress = traceActive > 0.015 ? clamp((p - 0.22) / 0.305) : 0;
    dataPulse.visible = traceActive > 0.015;
    if (dataPulse.visible) dataPulse.position.copy(dataRoute.getPoint(signalProgress));
    const signal = 0.12 + origin * 0.12 + logic * 0.35 + runtime * 0.65 + forge * 0.44;
    copper.emissiveIntensity = signal;
    indicator.emissiveIntensity = 0.35 + logic * 0.6 + runtime * 1.1 + forge * 0.75;
    separation = Math.abs(leftShell.position.x - initial.leftX) + Math.abs(rightShell.position.x - initial.rightX);
  };
  // A focused inspection light reveals the same dark surfaces without changing
  // their material identity in other chapters. Updating color uniforms avoids
  // a CSS filter over the full canvas and keeps contact shading intact.
  const setInspectionLighting = (amount: number) => {
    const focus = smooth(amount);
    inspectionPalette.forEach(({ material, base, lifted }) => material.color.copy(base).lerp(lifted, focus));
  };

  const dispose = () => {
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
  };
  setState(0, 0);
  return { group: root, leftArm: forearm, setState, setInspectionLighting, getShellSeparation: () => separation, getSignalProgress: () => signalProgress, dispose };
}
