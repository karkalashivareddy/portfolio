import {
  BufferGeometry,
  BoxGeometry,
  CatmullRomCurve3,
  Color,
  ExtrudeGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  Material,
  Mesh,
  MeshPhysicalMaterial,
  PlaneGeometry,
  Shape,
  TubeGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export type ArchitectEnvironment = {
  group: Group;
  setProgress: (progress: number, time: number, mobile?: boolean) => void;
  dispose: () => void;
};

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const floorShadow = new Color(0x514c46);
const floorLight = new Color(0xaaa69d);
const logicFloor = new Color(0x34383a);
const wallShadow = new Color(0x55585a);
const wallLight = new Color(0xc9c4b9);
const logicWall = new Color(0x3b4042);
const porcelainLight = new Color(0xc9c4b9);
const porcelainLogic = new Color(0x55595a);
const forgeGraphite = new Color(0x252a2c);
const coolGraphite = new Color(0x101316);
const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

function mergeStaticMeshes(parent: Group, geometryLedger: BufferGeometry[]) {
  const byMaterial = new Map<Material, BufferGeometry[]>();
  const staticMeshes = parent.children.filter((child): child is Mesh => child instanceof Mesh && !(child instanceof InstancedMesh));
  for (const mesh of staticMeshes) {
    if (Array.isArray(mesh.material)) continue;
    mesh.updateMatrix();
    const geometry = mesh.geometry.clone();
    geometry.applyMatrix4(mesh.matrix);
    const parts = byMaterial.get(mesh.material) ?? [];
    parts.push(geometry);
    byMaterial.set(mesh.material, parts);
    parent.remove(mesh);
  }
  for (const [material, parts] of byMaterial) {
    const retained = new Set<BufferGeometry>();
    const compatible = new Map<string, BufferGeometry[]>();
    for (const geometry of parts) {
      const signature = Object.entries(geometry.attributes)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, attribute]) => `${name}:${attribute.array.constructor.name}:${attribute.itemSize}:${attribute.normalized}`)
        .join("|");
      const indexType = geometry.index?.array.constructor.name ?? "plain";
      const morphLayout = Object.entries(geometry.morphAttributes)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, attributes]) => `${name}:${attributes.map((attribute) => `${attribute.array.constructor.name}:${attribute.itemSize}`).join(",")}`)
        .join("|");
      const key = `${indexType}:${signature}:${morphLayout}`;
      const bucket = compatible.get(key) ?? [];
      bucket.push(geometry);
      compatible.set(key, bucket);
    }
    for (const [layout, compatibleParts] of compatible) {
      if (compatibleParts.length < 2) {
        const geometry = compatibleParts[0];
        const mesh = new Mesh(geometry, material);
        mesh.name = `${parent.name}-${material.name || "shared-material"}-${layout}`;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        parent.add(mesh);
        geometryLedger.push(geometry);
        retained.add(geometry);
        continue;
      }
      const merged = mergeGeometries(compatibleParts, false);
      if (!merged) {
        // Keep the scene intact if Three.js rejects an unusual geometry layout.
        // Dropping these clones here used to create missing structures after a
        // failed merge, while disposal below then invalidated their buffers.
        compatibleParts.forEach((geometry, index) => {
          const mesh = new Mesh(geometry, material);
          mesh.name = `${parent.name}-${material.name || "shared-material"}-${layout}-fallback-${index + 1}`;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          parent.add(mesh);
          geometryLedger.push(geometry);
          retained.add(geometry);
        });
        continue;
      }
      merged.computeBoundingBox();
      merged.computeBoundingSphere();
      const mesh = new Mesh(merged, material);
      mesh.name = `${parent.name}-${material.name || "shared-material"}-${layout}-merged`;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      geometryLedger.push(merged);
    }
    // The cloned transformed inputs are temporary even when incompatible with
    // a merge bucket; unmerged source meshes remain mounted on the parent.
    parts.forEach((geometry) => {
      if (!retained.has(geometry)) geometry.dispose();
    });
  }
}

/**
 * A real, scroll-reactive Three.js exhibition environment. The atmosphere is
 * constructed from authored geometry so the primary scene never depends on a
 * flat photographic background plate.
 */
export function createArchitectEnvironment(): ArchitectEnvironment {
  const group = new Group();
  group.name = "architect-authored-gallery-environment";

  const porcelain = new MeshPhysicalMaterial({ color: 0xc9c4b9, roughness: 0.72, metalness: 0.04 });
  const mineral = new MeshPhysicalMaterial({ color: 0x777873, roughness: 0.78, metalness: 0.12 });
  const graphite = new MeshPhysicalMaterial({ color: 0x222528, roughness: 0.56, metalness: 0.42 });
  const obsidian = new MeshPhysicalMaterial({ color: 0x111518, roughness: 0.44, metalness: 0.38 });
  const titanium = new MeshPhysicalMaterial({ color: 0x9ca3a6, roughness: 0.4, metalness: 0.68 });
  const copper = new MeshPhysicalMaterial({
    color: 0xb87951,
    roughness: 0.36,
    metalness: 0.72,
    emissive: 0x3b1809,
    emissiveIntensity: 0.16,
  });
  const floorMaterial = new MeshPhysicalMaterial({ color: 0x615a51, roughness: 0.74, metalness: 0.08 });
  const materials = [porcelain, mineral, graphite, obsidian, titanium, copper, floorMaterial];
  const geometries: BufferGeometry[] = [];

  const box = (
    parent: Group,
    name: string,
    material: MeshPhysicalMaterial,
    size: [number, number, number],
    position: [number, number, number],
    rotation: [number, number, number] = [0, 0, 0],
  ) => {
    const radius = Math.min(0.075, Math.min(...size) * 0.22);
    const geometry = new RoundedBoxGeometry(...size, 3, radius);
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

  const folded = (
    parent: Group,
    name: string,
    outline: Array<[number, number]>,
    depth: number,
    material: MeshPhysicalMaterial,
    position: [number, number, number],
    rotation: [number, number, number] = [0, 0, 0],
  ) => {
    const shape = new Shape();
    shape.moveTo(...outline[0]);
    for (let index = 1; index < outline.length; index += 1) shape.lineTo(...outline[index]);
    shape.closePath();
    const geometry = new ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: Math.min(0.055, depth * 0.16),
      bevelThickness: Math.min(0.055, depth * 0.16),
      curveSegments: 2,
    });
    geometry.computeVertexNormals();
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

  const floor = new Mesh(new PlaneGeometry(120, 120), floorMaterial);
  floor.name = "continuous-mineral-floor";
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -1.12, -27);
  floor.receiveShadow = true;
  group.add(floor);
  geometries.push(floor.geometry as PlaneGeometry);

  // A shallow inlaid gallery datum anchors the character and catches light.
  const dais = new Group();
  dais.name = "offset-gallery-datum";
  group.add(dais);
  box(dais, "datum-main", graphite, [4.2, 0.06, 2.8], [0, -1.12, -2.1]);
  box(dais, "datum-upper-offset", porcelain, [2.7, 0.035, 1.45], [-0.25, -1.075, -2.35], [0, -0.035, 0]);
  box(dais, "datum-copper-registration", copper, [2.6, 0.018, 0.025], [0.08, -1.046, -2.65]);

  // Tall, offset wall wings leave an intentional aperture in the center.
  // Separate planes and recesses create actual parallax instead of a backdrop.
  const wings: Group[] = [];
  for (const side of [-1, 1] as const) {
    const wing = new Group();
    wing.name = side < 0 ? "west-folded-gallery-wing" : "east-folded-gallery-wing";
    wing.position.set(side * 6.35, 1.18, -6.35);
    // Keep the perimeter architecture at exhibition scale. At full scale the
    // close wall wings cropped into enormous blank panels and visually
    // overwhelmed both the Architect and chapter typography.
    wing.scale.set(0.48, 0.58, 0.52);
    group.add(wing);
    wings.push(wing);
    folded(wing, "wing-shadow-recess", [[-1.1, -3.2], [0.65, -3.5], [0.48, -1.22], [0.72, 0.6], [0.08, 3.3], [-0.92, 3.5], [-0.58, 0.55]], 0.42, obsidian, [side * 0.92, 0.2, -0.18], [0, side * -0.1, side * 0.035]);
    folded(wing, "wing-mineral-face", [[-0.88, -3.46], [0.28, -3.32], [0.62, -0.84], [0.32, 1.06], [-0.08, 3.7], [-1.14, 3.32], [-0.62, 0.24]], 0.36, side < 0 ? mineral : porcelain, [side * 1.82, 0.18, -0.48], [0, side * -0.17, side * 0.018]);
    box(wing, "wing-return-edge", graphite, [0.18, 7.5, 1.05], [side * 2.66, 0.1, -0.06], [0, side * -0.12, 0]);
    box(wing, "wing-copper-inset", copper, [0.035, 4.35, 0.045], [side * 1.13, -0.12, 0.052], [0, 0, side * 0.025]);
  }

  // The portal is assembled from independently authored structural members.
  // Its aperture aligns with the camera path and opens toward the last chapter.
  const portal = new Group();
  portal.name = "monumental-open-portal";
  portal.position.set(0, 0.02, -8.35);
  group.add(portal);
  folded(portal, "portal-west-pier-outer", [[-0.24, -2.9], [0.28, -2.62], [0.18, -0.6], [0.42, 2.4], [-0.02, 2.9], [-0.34, 1.55]], 0.62, graphite, [-3.72, 1.68, 0]);
  box(portal, "portal-west-pier-inner", titanium, [0.11, 4.4, 0.18], [-3.47, 1.58, 0.2]);
  folded(portal, "portal-east-pier-outer", [[-0.3, -3.2], [0.3, -2.88], [0.22, -0.5], [0.56, 2.7], [0.12, 3.25], [-0.4, 1.12]], 0.72, porcelain, [3.55, 1.6, -0.18], [0, 0, -0.025]);
  box(portal, "portal-east-pier-shadow", obsidian, [0.14, 5.1, 0.18], [3.27, 1.43, 0.22]);
  box(portal, "portal-cutaway-lintel", graphite, [7.15, 0.38, 0.9], [-0.1, 4.88, -0.32], [0, 0, -0.045]);
  folded(portal, "portal-floating-mineral-cap", [[-1.85, -0.12], [-0.72, -0.04], [0.66, 0.06], [1.92, 0.26], [1.48, 0.32], [0.22, 0.22], [-1.32, 0.13]], 1.24, porcelain, [1.22, 5.1, -0.7], [0, -0.07, -0.045]);
  box(portal, "portal-copper-datum", copper, [3.8, 0.035, 0.045], [1.58, 4.65, 0.16], [0, 0, -0.045]);

  // Foreground fins travel past the lens for depth; all geometry is shared by
  // the chapter progression and fully removable on teardown.
  const foreground = new Group();
  foreground.name = "foreground-cutaway-fins";
  group.add(foreground);
  folded(foreground, "near-west-graphite-cutaway", [[-0.16, -2.7], [0.26, -2.5], [0.3, -0.75], [0.46, 1.85], [0.12, 2.45], [-0.3, 1.2]], 1.25, obsidian, [-5.15, 1.45, 1.85], [0, 0.12, -0.13]);
  box(foreground, "near-west-mineral-edge", mineral, [0.12, 4.3, 0.52], [-4.86, 1.2, 1.25], [0, -0.08, -0.05]);
  folded(foreground, "near-east-porcelain-cutaway", [[-0.24, -2.55], [0.18, -2.36], [0.35, -0.45], [0.5, 1.95], [0.06, 2.2], [-0.36, 0.92]], 1.18, porcelain, [5.2, 1.58, 1.12], [0, -0.14, 0.1]);
  box(foreground, "near-east-graphite-return", graphite, [0.14, 3.45, 0.46], [4.88, 1.2, 0.75], [0, 0.12, 0.08]);

  // A receding set of roof blades breaks the frame at the top edge rather than
  // enclosing the scene in a generic rectangular room.
  const canopy = new Group();
  canopy.name = "offset-ceiling-cutaways";
  canopy.position.set(0, 4.85, -4.95);
  group.add(canopy);
  folded(canopy, "canopy-west-slab", [[-2.1, -0.2], [-1.52, -0.12], [-0.3, -0.02], [1.95, 0.15], [1.42, 0.26], [-0.46, 0.2], [-1.84, 0.1]], 3.15, graphite, [-3.35, 0, 0], [0.035, 0.08, -0.025]);
  folded(canopy, "canopy-east-slab", [[-1.72, -0.18], [-0.74, -0.1], [0.48, 0.08], [1.66, 0.24], [0.92, 0.29], [-0.46, 0.21], [-1.45, 0.14]], 2.5, mineral, [3.4, -0.12, -0.55], [-0.025, -0.11, 0.035]);
  box(canopy, "canopy-copper-edge", copper, [2.8, 0.028, 0.05], [2.36, -0.22, -0.12], [0, 0, 0.035]);

  // One copper system pathway is inset into the floor and rises through the
  // architecture. Its emissive response changes through Logic and Forge.
  const signalCurve = new CatmullRomCurve3([
    new Vector3(-7.2, -1.045, 0.8),
    new Vector3(-4.8, -1.035, 0.45),
    new Vector3(-2.4, -1.015, -0.52),
    new Vector3(-0.3, -0.96, -1.45),
    new Vector3(2.15, -0.72, -2.35),
    new Vector3(3.4, 0.1, -4.1),
    new Vector3(3.45, 2.6, -5.0),
  ]);
  const signalGeometry = new TubeGeometry(signalCurve, 96, 0.024, 6, false);
  const signal = new Mesh(signalGeometry, copper);
  signal.name = "copper-request-path-through-gallery";
  signal.castShadow = true;
  group.add(signal);
  geometries.push(signalGeometry);

  // Hairline floor registration marks add scale cues with low draw cost.
  const seamGeometry = new BoxGeometry(0.008, 0.004, 3.2);
  geometries.push(seamGeometry);
  const seamMaterial = new MeshPhysicalMaterial({ color: 0x5c6263, roughness: 0.7, metalness: 0.42 });
  materials.push(seamMaterial);
  const seams = new InstancedMesh(seamGeometry, seamMaterial, 5);
  seams.name = "floor-registration-seams";
  seams.castShadow = false;
  seams.receiveShadow = false;
  const matrix = new Matrix4();
  for (let index = 0; index < 5; index++) {
    matrix.makeTranslation(-2.5 + index * 1.25, -1.108, -1.1);
    seams.setMatrixAt(index, matrix);
  }
  seams.instanceMatrix.needsUpdate = true;
  group.add(seams);

  const horizon = new Group();
  horizon.name = "beyond-opening-architectural-horizon";
  horizon.position.set(0, -0.05, -17.5);
  group.add(horizon);
  folded(horizon, "horizon-west-monolith", [[-0.36, -3.8], [0.2, -3.3], [0.58, -0.8], [0.48, 2.9], [-0.04, 3.7], [-0.54, 1.1]], 0.7, graphite, [-3.85, 0.1, 0], [0, 0.06, -0.025]);
  folded(horizon, "horizon-east-monolith", [[-0.54, -3.35], [0.08, -3.75], [0.62, -1.1], [0.35, 2.8], [-0.08, 3.55], [-0.62, 1.55]], 0.82, porcelain, [3.72, 0.08, -0.1], [0, -0.08, 0.025]);
  folded(horizon, "horizon-offset-lintel", [[-2.5, -0.14], [-1.6, -0.04], [-0.3, 0.06], [2.25, 0.28], [1.62, 0.34], [-0.54, 0.22], [-2.04, 0.16]], 1.15, mineral, [0.18, 3.95, 0], [0, 0.045, -0.035]);
  const apertureMaterial = new MeshPhysicalMaterial({ color: 0x55483b, roughness: 0.82, metalness: 0.02, emissive: 0x8c745a, emissiveIntensity: 0.18 });
  materials.push(apertureMaterial);
  folded(horizon, "softly-lit-distance-beyond-the-world", [[-2.7, -1.55], [-1.5, -1.38], [0.35, -1.06], [2.55, -0.3], [2.2, 0.94], [0.08, 1.58], [-1.92, 1.12], [-2.82, 0.13]], 0.055, apertureMaterial, [1.35, 0.62, -0.58]);
  folded(horizon, "horizon-copper-datum", [[-1.9, -0.04], [-0.6, 0.015], [0.58, 0.09], [1.93, 0.2], [0.84, 0.23], [-0.42, 0.16], [-1.65, 0.1]], 0.065, copper, [0.05, -2.1, 0.18], [0, 0, 0.018]);

  [dais, ...wings, portal, foreground, canopy, horizon].forEach((parent) => mergeStaticMeshes(parent, geometries));

  const setProgress = (progress: number, time: number, mobile = false) => {
    const p = clamp(progress);
    const origin = smooth((p - 0.065) / 0.11);
    const logic = smooth((p - 0.23) / 0.12);
    const architecture = smooth((p - 0.34) / 0.13);
    const logicSpace = smooth((p - 0.18) / 0.1) * (1 - smooth((p - 0.31) / 0.09));
    const forge = smooth((p - 0.49) / 0.12);
    const exhibition = smooth((p - 0.63) / 0.16);
    const beyond = smooth((p - 0.9) / 0.1);

    // The lighter Origin reading frame needs the side wings to retreat farther
    // than the opening walls; the old small shift left fin silhouettes behind
    // both the editorial copy and the avatar.
    wings[0].position.x = -6.35 - origin * 8 - architecture * 0.8 - beyond * 2.1;
    wings[1].position.x = 6.35 + origin * 8 + architecture * 1.05 + beyond * 2.2;
    wings[0].rotation.y = 0.02 + origin * 0.08 + Math.sin(time * 0.18) * 0.002;
    wings[1].rotation.y = -0.02 - origin * 0.1 - Math.sin(time * 0.18) * 0.002;
    // Keep the opening and exhibition floor visually open. These tall fins
    // belong to the architectural passage, where they frame the camera path.
    const corridor = p > 0.31 && p < 0.64;
    wings[0].visible = corridor;
    wings[1].visible = corridor;
    portal.position.x = Math.sin(p * Math.PI * 2) * 0.12;
    portal.position.z = -8.35 - origin * 11 + architecture * 0.45 - beyond * 4.3;
    portal.rotation.set(0, Math.sin(p * Math.PI * 1.6) * 0.018, 0);
    const portalScale = 0.62 - origin * 0.28 + 0.06 * Math.sin(p * Math.PI * 2) - beyond * 0.08;
    const responsivePortalScale = mobile ? portalScale * 0.82 : portalScale;
    portal.scale.set(responsivePortalScale, responsivePortalScale, responsivePortalScale);
    // Keep the open architectural frame in the compact composition too; the
    // phone camera is already reframed centrally and uses a lighter stage set.
    // Let the opening breathe; revealing the lintel immediately placed a
    // stray black bar over the character's silhouette in the first viewport.
    portal.visible = corridor;
    foreground.position.x = (p < 0.43 ? 0 : architecture * 1.15) - beyond * 3.8;
    foreground.position.z = 1.85 + logic * 0.45 - beyond * 4.4;
    foreground.rotation.y = -0.025 + architecture * 0.05;
    // Reserve the near cutaway fins for the software-architecture and Forge
    // chapters; leaving them in the opening, gallery, and ending made one
    // crowded environment persist behind unrelated editorial compositions.
    foreground.visible = !mobile && p > 0.32 && p < 0.67;
    canopy.position.y = 4.85 - logic * 0.2 - beyond * 1.6;
    canopy.position.z = -4.95 - architecture * 0.75;
    canopy.rotation.y = 0.015 - beyond * 0.05;
    canopy.visible = !mobile && p > 0.32 && p < 0.67;
    dais.visible = !mobile && (p < 0.085 || corridor);
    seams.visible = !mobile && (p < 0.085 || corridor);
    dais.position.y = -0.06 * architecture + 0.025 * Math.sin(time * 0.22);
    dais.rotation.y = 0.015 * Math.sin(p * Math.PI * 2);
    // The accessible mobile trace already carries the request path. Avoid a
    // second full-screen copper tube crossing headings and controls there.
    signal.visible = !mobile && p > 0.22 && p < 0.64;
    copper.emissiveIntensity = 0.1 + logic * 0.22 + Math.sin(Math.PI * forge) * 0.82 + exhibition * 0.08;
    copper.color.setHSL(0.064 - forge * 0.012, 0.48 + forge * 0.2, 0.48 + Math.sin(Math.PI * forge) * 0.08);
    const floorExposure = smooth(origin * 0.72 + exhibition * 0.28 - beyond * 0.62) * (1 - logicSpace);
    floorMaterial.color.copy(floorShadow).lerp(floorLight, floorExposure).lerp(logicFloor, logicSpace);
    const wallExposure = clamp(origin * 0.65 + exhibition * 0.35) * (1 - logicSpace);
    mineral.color.copy(wallShadow).lerp(wallLight, wallExposure).lerp(logicWall, logicSpace);
    porcelain.color.copy(porcelainLight).lerp(porcelainLogic, logicSpace);
    obsidian.color.lerpColors(coolGraphite, forgeGraphite, forge * 0.45);
    horizon.visible = p > 0.82;
    const horizonReveal = smooth((p - 0.82) / 0.18);
    horizon.position.z = -17.5 + horizonReveal * 5.4;
    horizon.position.x = horizonReveal * 0.72;
    horizon.scale.setScalar(0.52 + horizonReveal * 0.16);
    horizon.rotation.y = Math.sin(p * Math.PI) * 0.025;
    apertureMaterial.emissiveIntensity = 0.18 + horizonReveal * 0.82;
  };

  setProgress(0, 0);

  return {
    group,
    setProgress,
    dispose() {
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
    },
  };
}
