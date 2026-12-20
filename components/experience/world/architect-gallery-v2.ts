import { Color, Group, Mesh, MeshPhysicalMaterial, PlaneGeometry } from "three";

export type ArchitectGalleryV2 = {
  group: Group;
  setProgress: (progress: number, time: number, mobile?: boolean) => void;
  dispose: () => void;
};

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t); };

/** A restrained continuous studio floor lets the authored instrument stay the focal point. */
export function createArchitectGalleryV2(): ArchitectGalleryV2 {
  const group = new Group();
  group.name = "continuous-instrument-studio-floor";
  // The floor extends beyond the camera frustum so fast camera moves never
  // expose a sharp plane edge across the stage. Dark graphite keeps the
  // visible ground distinct from the machine without cutting through copy.
  const geometry = new PlaneGeometry(500, 500);
  const material = new MeshPhysicalMaterial({ color: 0x1b1d1d, roughness: 0.88, metalness: 0.06 });
  const floor = new Mesh(geometry, material);
  floor.name = "single-grounded-graphite-studio-floor";
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -.985;
  floor.receiveShadow = true;
  group.add(floor);

  const base = new Color(0x1b1d1d);
  const origin = new Color(0x282724);
  const logic = new Color(0x202729);
  const forge = new Color(0x29211c);
  const setProgress = (progress: number) => {
    const p = clamp(progress);
    const originAmount = smooth((p - .055) / .13) * (1 - smooth((p - .18) / .12));
    const logicAmount = smooth((p - .22) / .1) * (1 - smooth((p - .35) / .1));
    const forgeAmount = smooth((p - .49) / .11) * (1 - smooth((p - .66) / .1));
    material.color.copy(base).lerp(origin, originAmount).lerp(logic, logicAmount).lerp(forge, forgeAmount);
  };
  setProgress(0);
  return {
    group,
    setProgress,
    dispose() { geometry.dispose(); material.dispose(); },
  };
}
