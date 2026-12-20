import {
  ACESFilmicToneMapping, BackSide, BufferGeometry, CatmullRomCurve3, Color, DirectionalLight, FogExp2, Group,
  HemisphereLight, MathUtils, Mesh, MeshPhysicalMaterial, PointLight, VSMShadowMap,
  Material, PerspectiveCamera, PMREMGenerator, Scene, ShadowMaterial, SRGBColorSpace, Vector3,
  PlaneGeometry, ShaderMaterial, SphereGeometry, TetrahedronGeometry, TubeGeometry, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createArchitectRigV20 } from "../experience/avatar/architect-design-v20";
import { createArchitectGalleryV2 } from "../experience/world/architect-gallery-v2";
import { createArchitectWorld } from "../experience/world/architect-world";

export type StudioSceneState = { progress: number; reducedMotion: boolean; timeline?: "prototype" | "journey" };
export type StudioSceneHandle = {
  update: (state: StudioSceneState) => void;
  setExperiment: (kind: "logic" | "forge", value: number) => void;
  getState: () => { camera: string; cameraQuaternion: string; fov: number; objectPosition: string; objectRotation: string; spread: number; shellSeparation: number; geometryGroups: string[]; drawCalls: number; triangles: number };
  dispose: () => void;
};
type Frame = { at: number; camera: [number,number,number]; target: [number,number,number]; fov: number; avatar: [number,number,number]; rotation: [number,number,number]; spread: number; light: number; background: number };

const JOURNEY: Frame[] = [
  {at:0,camera:[-0.15,.25,7.6],target:[0.55,-.05,0],fov:40,avatar:[.35,-.55,.2],rotation:[.02,-.18,-.01],spread:0,light:1.05,background:0x1a1b1c},
  {at:1/7,camera:[-.55,.45,7.4],target:[.25,.1,-.25],fov:39,avatar:[.3,-.55,-.15],rotation:[.03,.18,-.02],spread:.08,light:.95,background:0x222321},
  {at:2/7,camera:[1.05,.35,6.8],target:[.35,.05,-.45],fov:42,avatar:[2.8,-.65,-.25],rotation:[.06,.42,.01],spread:.26,light:1.08,background:0x2a2b2a},
  // Invisible World is a close inspection of the same authored instrument.
  // Keep it in the right-hand visual lane while giving the dark graphite and
  // titanium surfaces enough camera scale to read at normal desktop size.
  {at:3/7,camera:[-.45,.42,4.75],target:[.1,.04,-.65],fov:41,avatar:[2.6,-.55,-1],rotation:[0,.55,.03],spread:.5,light:1.08,background:0x1c1f22},
  {at:4/7,camera:[-.85,-.15,5.6],target:[.15,-.05,-.7],fov:48,avatar:[2.9,-.6,-.5],rotation:[.08,.34,.04],spread:.9,light:1.35,background:0x2d211c},
  {at:5/7,camera:[1.05,.35,7.0],target:[.2,.0,-.6],fov:41,avatar:[3.4,-.55,-.6],rotation:[0,.34,-.03],spread:.38,light:1.0,background:0x1f201f},
  {at:6/7,camera:[-.45,.65,8.0],target:[.0,.2,-1],fov:39,avatar:[2.1,-.55,-.35],rotation:[0,.2,0],spread:.18,light:1.15,background:0x2a2a28},
  {at:1,camera:[0,.25,9.6],target:[0,.2,-1.1],fov:37,avatar:[1.1,-.6,-.5],rotation:[0,.45,0],spread:.62,light:1.1,background:0x1a1a19},
];
const JOURNEY_CAMERA_PATH = new CatmullRomCurve3(JOURNEY.map((frame)=>new Vector3(...frame.camera)),false,"centripetal",.45);
const JOURNEY_TARGET_PATH = new CatmullRomCurve3(JOURNEY.map((frame)=>new Vector3(...frame.target)),false,"centripetal",.4);
const SKY_PALETTE: Array<[number, number, number]> = [
  [0x121719, 0x39312a, 0x171a1a],
  [0x79766f, 0xb7ac9c, 0x716d66],
  [0x454a4c, 0x79766f, 0x383d40],
  [0x151a1e, 0x49423b, 0x202327],
  [0x291c16, 0x885b41, 0x2e221b],
  [0xc6c1b8, 0xf0e9df, 0xa49e95],
  [0x888883, 0xded9d0, 0x777873],
  [0x111517, 0x776650, 0x202222],
];
const PROTOTYPE: Frame[] = [
  {at:0,camera:[0,.15,8.2],target:[0,.1,0],fov:38,avatar:[.8,-.55,.2],rotation:[0,-.2,0],spread:0,light:1,background:0xd6d0c5},
  {at:.25,camera:[-.7,.4,7.1],target:[0,.1,-.3],fov:42,avatar:[.65,-.55,-.2],rotation:[.04,.55,0],spread:.12,light:1.2,background:0xe6e0d6},
  {at:.5,camera:[.4,.55,6.4],target:[0,.25,-.8],fov:47,avatar:[-.15,-.55,-.7],rotation:[.1,1.35,.02],spread:.3,light:1.15,background:0xbdbab3},
  {at:.75,camera:[-.5,.15,5.1],target:[0,0,-1.2],fov:52,avatar:[-.75,-.5,-1],rotation:[0,2.4,.04],spread:.65,light:.9,background:0x27292b},
  {at:1,camera:[0,.3,4.8],target:[0,.15,-1.6],fov:54,avatar:[0,-.5,-1.6],rotation:[.05,3.4,0],spread:1,light:1.25,background:0x252729},
];
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
const smooth=(x:number)=>{const t=clamp(x);return t*t*(3-2*t);};
const backgroundStart=new Color();
const backgroundEnd=new Color();
function resolveSegment(frames:Frame[],p:number){
  const value=clamp(p);let index=0;
  while(index<frames.length-2&&value>frames[index+1].at)index++;
  const from=frames[index],to=frames[index+1];
  const local=smooth((value-from.at)/(to.at-from.at));
  return {index,local,pathProgress:(index+local)/(frames.length-1)};
}
function interpolate(frames:Frame[],p:number):Frame{
  const {index:i,local:t}=resolveSegment(frames,p);
  const a=frames[i],b=frames[i+1],mix=(x:number,y:number)=>MathUtils.lerp(x,y,t);
  return {at:p,camera:[mix(a.camera[0],b.camera[0]),mix(a.camera[1],b.camera[1]),mix(a.camera[2],b.camera[2])],target:[mix(a.target[0],b.target[0]),mix(a.target[1],b.target[1]),mix(a.target[2],b.target[2])],fov:mix(a.fov,b.fov),avatar:[mix(a.avatar[0],b.avatar[0]),mix(a.avatar[1],b.avatar[1]),mix(a.avatar[2],b.avatar[2])],rotation:[mix(a.rotation[0],b.rotation[0]),mix(a.rotation[1],b.rotation[1]),mix(a.rotation[2],b.rotation[2])],spread:mix(a.spread,b.spread),light:mix(a.light,b.light),background:backgroundStart.setHex(a.background).lerp(backgroundEnd.setHex(b.background),t).getHex()};
}

export function createStudioScene(canvas:HTMLCanvasElement,report:(detail:Record<string,string|number>)=>void):StudioSceneHandle{
  const initializeStarted=performance.now();
  const rendererStarted=performance.now();
  const renderer=new WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance",preserveDrawingBuffer:false});
  report({rendererInitMs:Number((performance.now()-rendererStarted).toFixed(1))});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<720?1.1:1.45));renderer.setSize(canvas.clientWidth||innerWidth,canvas.clientHeight||innerHeight,false);renderer.outputColorSpace=SRGBColorSpace;renderer.toneMapping=ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;renderer.shadowMap.enabled=true;renderer.shadowMap.type=VSMShadowMap;
  const scene=new Scene();const background=new Color(0x242322);scene.background=background;scene.fog=new FogExp2(background,0.026);
  const camera=new PerspectiveCamera(39,1,.1,80);camera.position.set(0,.15,9.8);
  const skyPalette=SKY_PALETTE.map(([top,horizon,nadir])=>({top:new Color(top),horizon:new Color(horizon),nadir:new Color(nadir)}));
  const skyUniforms={uTop:{value:skyPalette[0].top},uHorizon:{value:skyPalette[0].horizon},uNadir:{value:skyPalette[0].nadir}};
  const skyMaterial=new ShaderMaterial({
    name:"scroll-reactive-architectural-sky",
    uniforms:skyUniforms,
    vertexShader:"varying vec3 vDirection; void main(){vDirection=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader:"uniform vec3 uTop;uniform vec3 uHorizon;uniform vec3 uNadir;varying vec3 vDirection;void main(){float h=normalize(vDirection).y;vec3 color=h>=0.0?mix(uHorizon,uTop,smoothstep(0.0,0.78,h)):mix(uHorizon,uNadir,1.0-smoothstep(-0.62,0.0,h));gl_FragColor=vec4(color,1.0);\n#include <colorspace_fragment>\n}",
    side:BackSide,depthTest:false,depthWrite:false,fog:false,toneMapped:false,
  });
  const sky=new Mesh(new SphereGeometry(64,24,16),skyMaterial);sky.name="continuous-gradient-sky-dome";sky.renderOrder=-100;scene.add(sky);
  const pathCameraPosition=new Vector3(),pathCameraTarget=new Vector3();
  const pmremStarted=performance.now();const pmrem=new PMREMGenerator(renderer);const room=new RoomEnvironment();scene.environment=pmrem.fromScene(room,0).texture;scene.environmentIntensity=.55;room.dispose();pmrem.dispose();
  report({environmentBakeMs:Number((performance.now()-pmremStarted).toFixed(1))});
  const hemi=new HemisphereLight(0xf6efe3,0x2f2d2a,.72);scene.add(hemi);
  const key=new DirectionalLight(0xffe6c2,2.15);key.position.set(-4.5,7.5,5.2);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=6;key.shadow.blurSamples=18;key.shadow.camera.near=.5;key.shadow.camera.far=28;key.shadow.bias=-.00018;scene.add(key);
  const fill=new DirectionalLight(0xcfd9e6,.55);fill.position.set(6.5,2.5,-4.5);scene.add(fill);
  // A chapter-only softbox reveals the graphite cassette and hinge faces in
  // the close systems inspection without changing the model's authored finish.
  const inspectionSoftbox=new DirectionalLight(0xffead4,0);inspectionSoftbox.position.set(2.8,4.6,3.4);scene.add(inspectionSoftbox);
  const inspectionFrontFill=new PointLight(0xffe5cb,0,14,2);inspectionFrontFill.position.set(1.55,1.45,3.8);scene.add(inspectionFrontFill);
  // Warm/cool contrast gives ceramic and machined metal readable edges.
  const warmBounce=new PointLight(0xd88a55,9.5,8,2);warmBounce.position.set(2.2,-.1,2.6);scene.add(warmBounce);
  const coolRim=new PointLight(0x9fb2c6,12,12,2);coolRim.position.set(-4.2,3.2,-4.2);scene.add(coolRim);
  const spec=new PointLight(0xfff3df,5.5,9,2);spec.position.set(1.8,3.8,3.2);scene.add(spec);
  // The authored gallery plate supplies the continuous mineral floor; this
  // transparent catcher adds only the live contact shadows of the model.
  const contactFloor=new Mesh(new PlaneGeometry(80,80),new ShadowMaterial({color:0x181512,opacity:.14}));
  contactFloor.name="architectural-contact-shadow-receiver";contactFloor.rotation.x=-Math.PI/2;contactFloor.position.y=-.984;contactFloor.receiveShadow=true;scene.add(contactFloor);
  const environmentStarted=performance.now();
  const environment=createArchitectGalleryV2();
  scene.add(environment.group);
  report({environmentBuildMs:Number((performance.now()-environmentStarted).toFixed(1))});
  const worldStarted=performance.now();
  const world=createArchitectWorld();
  scene.add(world.group);
  report({worldBuildMs:Number((performance.now()-worldStarted).toFixed(1))});
  const avatarStarted=performance.now();
  const architect=createArchitectRigV20();
  scene.add(architect.group);
  report({avatarBuildMs:Number((performance.now()-avatarStarted).toFixed(1)),initializeMs:Number((performance.now()-initializeStarted).toFixed(1))});
  const logicGroup=new Group();logicGroup.name="logic-traversal-graph";scene.add(logicGroup);
  const glow=new MeshPhysicalMaterial({color:0xe59a5f,emissive:0xb95b23,emissiveIntensity:1.5,roughness:.35});
  const logicNodes:Mesh[]=[];
  const nodeGeo=new SphereGeometry(0.095,12,10);
  const nodePositions:[[number,number,number],...Array<[number,number,number]>]=[[-.25,.55,-.6],[-1,.2,-.9],[.55,.2,-1],[.95,-.55,-1.2],[-.8,-.55,-.9],[.15,-.55,-1.3]];
  const logicPaths:[number,number][]=[[0,1],[0,2],[1,3],[1,4],[2,5]];
  const pathMaterial=new MeshPhysicalMaterial({color:0xb97950,metalness:.62,roughness:.3,emissive:0x5a2812,emissiveIntensity:.45});
  const logicEdges:Mesh[]=[];
  logicPaths.forEach(([a,b],index)=>{const points=[new Vector3(...nodePositions[a]),new Vector3(...nodePositions[b])];const curve=new CatmullRomCurve3(points);const path=new Mesh(new TubeGeometry(curve,20,.016,5,false),pathMaterial);path.name=`logic-edge-${index}`;path.renderOrder=5;path.material.depthTest=false;logicGroup.add(path);logicEdges.push(path);});
  nodePositions.forEach((pos,i)=>{const surface=i===0?glow:new MeshPhysicalMaterial({color:i%2?0xd7d1c6:0x7d858a,metalness:.48,roughness:.32,emissive:i===0?0x683314:0x000000,emissiveIntensity:.5});surface.depthTest=false;const m=new Mesh(nodeGeo,surface);m.position.set(...pos);m.castShadow=true;m.renderOrder=6;m.name=`logic-state-node-${i}`;logicGroup.add(m);logicNodes.push(m);});
  const fractureMaterials:MeshPhysicalMaterial[]=[];
  const fractureGroup=new Group();fractureGroup.name="forge-fracture-structure";scene.add(fractureGroup);
  const shardGeometry=new TetrahedronGeometry(.32,0);
  for(let i=0;i<9;i++){const material=new MeshPhysicalMaterial({color:i%2?0x363332:0x9d6546,metalness:.58,roughness:.42,emissive:0x481d0a,emissiveIntensity:0});fractureMaterials.push(material);const shard=new Mesh(shardGeometry,material);shard.name=`forge-rebuild-shard-${i}`;const angle=(i/9)*Math.PI*2;shard.position.set(Math.cos(angle)*.32,Math.sin(angle)*.48,-.45-Math.abs(i-4)*.045);shard.scale.set(.7+(i%3)*.18,1+(i%2)*.3,.7+(i%4)*.1);shard.rotation.set(angle*.3,angle*.5,(i-4)*.07);shard.castShadow=true;fractureGroup.add(shard);}
  const avatarMaterial=architect.group;
  let progress=0,reduced=false,timeline:"prototype"|"journey"="journey",active=true,disposed=false,sceneReady=false,experiment=0,experimentKind:"logic"|"forge"="logic",lastFrame=0,slow=0,frames=0,renderVerified=false,renderFailed=false;
  const resize=()=>{const w=Math.max(1,canvas.clientWidth||innerWidth),h=Math.max(1,canvas.clientHeight||innerHeight),mobile=w/h<.78;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=mobile?Math.max(49,interpolate(timeline==="journey"?JOURNEY:PROTOTYPE,progress).fov):interpolate(timeline==="journey"?JOURNEY:PROTOTYPE,progress).fov;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio||1,w<720?1.05:1.45));if(sceneReady)render();};
  const updateScene=(seconds:number,publishDiagnostics=false)=>{
    const p=reduced?0:progress;const f=interpolate(timeline==="journey"?JOURNEY:PROTOTYPE,p);const mobile=innerWidth<720||innerWidth/Math.max(1,innerHeight)<.78;
    // Resolve camera and scene values from the same eased chapter segment.
    // getPointAt() uses arc-length parameterization, which previously caused
    // the camera to miss authored chapter poses while materials and geometry
    // were already settling at those poses.
    const cameraProgress=timeline==="journey"?resolveSegment(JOURNEY,p).pathProgress:0;
    const cameraPosition=timeline==="journey"?JOURNEY_CAMERA_PATH.getPoint(cameraProgress,pathCameraPosition):pathCameraPosition.set(...f.camera);
    const cameraTarget=timeline==="journey"?JOURNEY_TARGET_PATH.getPoint(cameraProgress,pathCameraTarget):pathCameraTarget.set(...f.target);
    camera.position.set(cameraPosition.x*(mobile?.34:1),cameraPosition.y+(mobile?.15:.55),cameraPosition.z*(mobile?.82:.94));camera.fov=mobile?Math.max(49,f.fov):f.fov;camera.lookAt(cameraTarget.x*(mobile?.34:1),cameraTarget.y+(mobile?.52:.3),cameraTarget.z);camera.updateProjectionMatrix();
    sky.position.copy(camera.position);
    const mobileEnter=smooth((p-.04)/.12);
    const logicFocus=timeline==="journey"?smooth((p-.22)/.08)*(1-smooth((p-.35)/.1)):0;
    const originFocus=timeline==="journey"?smooth((p-.08)/.08)*(1-smooth((p-.19)/.08)):0;
    // Frame the complete articulated silhouette inside the architecture. The
    // previous 1.72x opening scale pushed the feet off-screen and let the shell
    // collide with the editorial copy; the authored character now has room to
    // read as a whole object before it travels deeper into the scene.
    const desktopEntry=smooth((p-.015)/.23),evolutionClearance=smooth((p-.81)/.035)*(1-smooth((p-.91)/.045));
    const mobileLogicDrift=mobile?1.05*logicFocus:0;
    const exhibitionFocus=timeline==="journey"?smooth((p-.63)/.05)*(1-smooth((p-.82)/.04)):0;
    const mobileClosing=mobile&&timeline==="journey"?smooth((p-.9)/.06):0;
    const invisibleWorldFocus=timeline==="journey"?smooth((p-.365)/.045)*(1-smooth((p-.505)/.045)):0;
    // The mobile Logic layout already has a touch-sized, semantically labelled
    // BFS graph. Keep the cinematic actor out of that compact reading area; on
    // desktop it remains as a distant observer beside the larger diagram.
    const mobileReadingChapters = p > .39 && p < .88;
    architect.group.visible=!(mobile&&(logicFocus>.08||mobileReadingChapters));
    const heroEmphasis=(1-desktopEntry)*(1-originFocus);
    architect.group.position.set(mobile?MathUtils.lerp(.65,.04,mobileEnter)+mobileLogicDrift+.45*originFocus:MathUtils.lerp(2.25+.03*heroEmphasis,MathUtils.clamp(f.avatar[0]*.42+.46+.72*originFocus+.85*logicFocus+.35*evolutionClearance-.28*exhibitionFocus+.2*originFocus,-.7,3.25),desktopEntry),mobile?MathUtils.lerp(-.12,-3.2,originFocus)+Math.sin(seconds*.45)*.01:-0.02+.1*originFocus-.04*logicFocus+Math.sin(seconds*.45)*.01,mobile?-.75:f.avatar[2]-.45*originFocus-.9*logicFocus);
    const originYaw=MathUtils.lerp(f.rotation[1]+(mobile?0:.24),mobile?.2:.12,originFocus);
    architect.group.rotation.set(f.rotation[0],MathUtils.lerp(originYaw,mobile?f.rotation[1]:.52,logicFocus)+Math.sin(seconds*.4)*.025,f.rotation[2]);
    // Keep a dedicated text-safe lane below the mobile identity. The previous
    // opening scale let the shoulder and foundation collide with the academic
    // line and signature statement at 390x844. The object grows back to its
    // authored chapter scale as the visitor enters Origin.
    const size=mobile?(MathUtils.lerp(.86,.9,mobileEnter)-.05*logicFocus)*MathUtils.lerp(1,1.02,mobileClosing)*(innerHeight<700?.92:1)*MathUtils.lerp(1,.88,originFocus):timeline==="journey"?MathUtils.lerp(1.06,.98,smooth((p-.08)/.16))+.025*heroEmphasis+.025*smooth((p-.86)/.12)+.05*originFocus+.025*logicFocus-.06*evolutionClearance:1.06;
    const desktopPresence=(timeline==="journey"?MathUtils.lerp(1.02,1,desktopEntry):1)*MathUtils.lerp(1,.72,exhibitionFocus);
    // Keep the layered instrument readable as one character in a broad camera
    // composition; the articulated boom and hanging counterweight set its width.
    const distantObserver=MathUtils.lerp(1,.9,logicFocus);
    const invisibleWorldScale=mobile?1:MathUtils.lerp(1,1.2,invisibleWorldFocus);
    const actorScale=size*distantObserver*(mobile?.72:.82)*desktopPresence*invisibleWorldScale;
    architect.group.scale.setScalar(actorScale);
    architect.group.position.y=-.985+1.16*actorScale-(mobile?.025*originFocus:0);
    // V19 is a grounded inspection instrument; keep its base planted on the datum.
    // plant feet on the floor. The y value above includes a restrained drift.
    architect.setState(p,seconds);
    architect.setInspectionLighting(mobile ? 0 : invisibleWorldFocus);
    environment.setProgress(p,seconds,mobile);
    // Keep one architectural language in the opening. The second, denser
    // environment is staged into the software-architecture and Forge chapters
    // instead of stacking its large cutaway panels over the gallery world.
    environment.group.visible=(!mobile&&(p<.20||p>.82))||(mobile&&p<.09);
    environment.group.scale.setScalar(mobile?.88:1);
    // The old gallery planes read as the rejected loose-slab sculpture in the
    // systems and forge chapters. Their job is now carried by the aligned,
    // accessible layer and contention diagrams in the DOM; keep the authored
    // articulated instrument as the only moving physical object.
    world.group.visible=false;world.group.position.set(mobile?.12:.34+1.1*smooth((p-.12)/.2),mobile?-.7:.18,0);world.group.scale.setScalar(mobile?.31:1.02);world.setProgress(p,seconds);
    const logicWindow=timeline==="journey"?clamp((p-.24)/.12):clamp((p-.2)/.25);
    const traversal=experimentKind==="logic"?Math.max(logicWindow,experiment):logicWindow;
    // The 3D traversal uses the same six-node topology as the accessible SVG
    // trace. Place it behind that editorial graph so the algorithm reads as
    // one layered scene instead of a second, unrelated object beside it.
    // Place the spatial traversal behind the visible BFS diagram. The former
    // right-side placement made it read as a second, unrelated exhibit.
    // Keep the interactive graph behind and beyond the Architect's inspecting
    // arm. At the former position its copper paths crossed the silhouette and
    // made the character look like a loose prop attached to a dashboard.
    logicGroup.position.set(mobile?0:4.15,mobile?-1.35:.18,-3.75);
    logicGroup.scale.set(.82,.82,.82);
    // The semantic BFS instrument is the single algorithm graphic; its
    // progress drives the Architect's inspection vane instead of duplicating
    // the graph as a second floating object in the same frame.
    logicGroup.visible=false;
    logicNodes.forEach((node,i)=>{const phase=traversal*5;const visited=i<=phase;node.visible=logicWindow>.025&&logicWindow<.99;node.scale.setScalar(node===logicNodes[0]?1:visited?1.18:.72);node.position.z=nodePositions[i][2]+Math.sin(seconds*.7+i)*.035;});logicEdges.forEach((edge,i)=>{edge.visible=logicWindow>.025&&logicWindow<.99;edge.material=pathMaterial;edge.scale.setScalar(i<traversal*5?1:.76);});
    const forgeBase=timeline==="journey"?clamp((p-.49)/.13):clamp((p-.55)/.22);const forge=Math.max(forgeBase,experimentKind==="forge"?experiment:0);fractureGroup.position.set(mobile?1.65:2.05,mobile?-.65:0,mobile?-2.1:-2.35);fractureGroup.scale.setScalar(mobile?.42:.72);fractureGroup.visible=!mobile&&forge>.025&&forge<.99;
    fractureGroup.children.forEach((obj,i)=>{obj.position.y=Math.sin(i*2.1)*.35+forge*Math.sin(i*3.7)*.9;obj.position.x=(i-4)*.38+(forge-.5)*Math.sign(i-4)*.18;obj.rotation.z=(i-4)*.07+forge*(i%2?-.6:.6);});
    fractureMaterials.forEach((m)=>m.emissiveIntensity=.05+Math.sin(Math.PI*forge)*.9);
    const interactActive=experimentKind==="logic"?logicWindow:forge;
    architect.leftArm.rotation.z=-.14+interactActive*(experimentKind==="logic"?.6:.25);
    background.setHex(f.background);scene.background=background;
    const skyPosition=p*(skyPalette.length-1),skyIndex=Math.min(skyPalette.length-2,Math.floor(skyPosition)),skyMix=smooth(skyPosition-skyIndex),skyFrom=skyPalette[skyIndex],skyTo=skyPalette[skyIndex+1];
    skyUniforms.uTop.value.copy(skyFrom.top).lerp(skyTo.top,skyMix);
    skyUniforms.uHorizon.value.copy(skyFrom.horizon).lerp(skyTo.horizon,skyMix);
    skyUniforms.uNadir.value.copy(skyFrom.nadir).lerp(skyTo.nadir,skyMix);
    if(scene.fog instanceof FogExp2)scene.fog.color.copy(skyUniforms.uHorizon.value);
    const chapterLight=1+(mobile?.12:.62)*invisibleWorldFocus;
    inspectionSoftbox.intensity=mobile?0:5.5*invisibleWorldFocus;
    inspectionFrontFill.intensity=mobile?0:58*invisibleWorldFocus;
    key.intensity=2.15*f.light*chapterLight;fill.intensity=.55*f.light*(1+(mobile?.18:1.3)*invisibleWorldFocus);warmBounce.intensity=9.5*f.light*(1+(mobile?.12:.65)*invisibleWorldFocus);coolRim.intensity=12*f.light*(1+(mobile?.18:.95)*invisibleWorldFocus);spec.intensity=5.5*f.light*chapterLight;scene.environmentIntensity=.62*f.light*(1+(mobile?.08:.42)*invisibleWorldFocus);
    const firstRenderStarted=performance.now();
    renderer.render(scene,camera);
    const renderDuration=Number((performance.now()-firstRenderStarted).toFixed(1));
    if(!renderVerified){renderVerified=true;const gl=renderer.getContext(),glError=gl.getError();renderFailed=glError!==gl.NO_ERROR;report(renderFailed?{render:"error",glError,firstRenderMs:renderDuration}:{render:"verified",firstRenderMs:renderDuration});}
    if(publishDiagnostics){canvas.dataset.progress=p.toFixed(3);canvas.dataset.camera=`${camera.position.x.toFixed(2)},${camera.position.y.toFixed(2)},${camera.position.z.toFixed(2)}`;canvas.dataset.object=`${architect.group.position.x.toFixed(2)},${architect.group.position.y.toFixed(2)},${architect.group.position.z.toFixed(2)}`;canvas.dataset.rotation=`${architect.group.rotation.x.toFixed(2)},${architect.group.rotation.y.toFixed(2)},${architect.group.rotation.z.toFixed(2)}`;canvas.dataset.spread=world.getSpread().toFixed(3);canvas.dataset.shellSeparation=architect.getShellSeparation().toFixed(3);canvas.dataset.experiment=`${experimentKind}:${experiment.toFixed(3)}`;canvas.dataset.drawCalls=String(renderer.info.render.calls);canvas.dataset.triangles=String(renderer.info.render.triangles);canvas.dataset.quality=mobile?"mobile":renderer.getPixelRatio()<1?"reduced":"desktop";}
  };
  const render=()=>{if(sceneReady)updateScene(performance.now()/1000,true);};
  const onFrame=(ms:number)=>{if(!active||disposed)return;frames++;const delta=lastFrame?(ms-lastFrame)/1000:0;lastFrame=ms;if(delta>.035)slow++;if(frames%90===0&&slow>38&&renderer.getPixelRatio()>1){renderer.setPixelRatio(Math.max(1,renderer.getPixelRatio()-.15));renderer.setSize(canvas.clientWidth||innerWidth,canvas.clientHeight||innerHeight,false);slow=0;}const publish=frames%90===0;updateScene(ms/1000,publish);if(publish)report({progress:Number(progress.toFixed(3)),camera:canvas.dataset.camera??"",object:canvas.dataset.object??"",drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,quality:canvas.dataset.quality??""});};
  const shouldAnimate=()=>sceneReady&&active&&!reduced&&timeline==="journey"&&progress<.65;
  const visibility=()=>{active=document.visibilityState==="visible";renderer.setAnimationLoop(shouldAnimate()?onFrame:null);if(active)render();};
  const prepareScene=()=>{sceneReady=false;renderer.setAnimationLoop(null);void renderer.compileAsync(scene,camera).then(()=>{if(disposed)return;sceneReady=true;render();renderer.setAnimationLoop(shouldAnimate()?onFrame:null);report(renderFailed?{assets:"error",environment:"authored-three-dimensional"}:{assets:"ready",environment:"authored-three-dimensional"});}).catch((error:unknown)=>{if(disposed)return;console.error("Architect material precompile failed; rendering fallback pass",error);sceneReady=true;render();renderer.setAnimationLoop(shouldAnimate()?onFrame:null);report(renderFailed?{assets:"error",environment:"authored-three-dimensional"}:{assets:"ready",environment:"authored-three-dimensional",compile:"fallback"});});};
  const contextLost=(event:Event)=>{event.preventDefault();active=false;sceneReady=false;renderer.setAnimationLoop(null);canvas.dataset.context="lost";report({context:"lost"});};
  const contextRestored=()=>{active=true;renderVerified=false;canvas.dataset.context="restored";prepareScene();report({context:"restored"});};
  const observer=new ResizeObserver(resize);observer.observe(canvas);document.addEventListener("visibilitychange",visibility);canvas.addEventListener("webglcontextlost",contextLost);canvas.addEventListener("webglcontextrestored",contextRestored);canvas.dataset.renderer="three-webgl";canvas.dataset.context="ready";prepareScene();
  return {update(next){progress=clamp(next.progress);reduced=next.reducedMotion;timeline=next.timeline??"journey";if(sceneReady){const shouldAnimate=!reduced&&active&&timeline==="journey"&&progress<.65;renderer.setAnimationLoop(shouldAnimate?onFrame:null);}render();},setExperiment(kind,value){experimentKind=kind;experiment=clamp(value);render();},getState(){const v=(x:Vector3)=>`${x.x.toFixed(2)},${x.y.toFixed(2)},${x.z.toFixed(2)}`;return {camera:v(camera.position),cameraQuaternion:`${camera.quaternion.x.toFixed(3)},${camera.quaternion.y.toFixed(3)},${camera.quaternion.z.toFixed(3)},${camera.quaternion.w.toFixed(3)}`,fov:camera.fov,objectPosition:v(avatarMaterial.position),objectRotation:`${avatarMaterial.rotation.x.toFixed(2)},${avatarMaterial.rotation.y.toFixed(2)},${avatarMaterial.rotation.z.toFixed(2)}`,spread:world.getSpread(),shellSeparation:architect.getShellSeparation(),geometryGroups:[avatarMaterial.name,world.group.name,environment.group.name,...logicNodes.map(n=>n.name),fractureGroup.name],drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles};},dispose(){disposed=true;active=false;sceneReady=false;renderer.setAnimationLoop(null);observer.disconnect();document.removeEventListener("visibilitychange",visibility);canvas.removeEventListener("webglcontextlost",contextLost);canvas.removeEventListener("webglcontextrestored",contextRestored);const geometrySet=new Set<BufferGeometry>(),materialSet=new Set<Material>();scene.traverse(o=>{if(o instanceof Mesh){geometrySet.add(o.geometry);if(Array.isArray(o.material))o.material.forEach(m=>materialSet.add(m));else materialSet.add(o.material);}});geometrySet.forEach(g=>g.dispose());materialSet.forEach(m=>m.dispose());renderer.dispose();}};
}
