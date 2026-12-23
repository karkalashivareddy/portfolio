import {
  ACESFilmicToneMapping, AmbientLight, BoxGeometry, CatmullRomCurve3, Color,
  DirectionalLight, FogExp2, Group, HemisphereLight, Mesh, MeshPhysicalMaterial,
  PerspectiveCamera, PlaneGeometry, PointLight, Scene, SphereGeometry, SRGBColorSpace, TubeGeometry,
  Vector3, WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Exhibit = { setStage: (stage: number) => void; setPointer: (x: number, y: number) => void; setReduced: (reduced: boolean) => void; setActive: (active: boolean) => void; dispose: () => void };
type Node = { mesh: Mesh; material: MeshPhysicalMaterial; home: Vector3; homeScale: Vector3; stage: number; index: number };

const palettes: Record<string, { accent: number; secondary: number; background: number; title: string; nodes: string[] }> = {
  "lifelink-blood-network": { accent: 0xb74748, secondary: 0xc68b59, background: 0x171313, title: "LifeLink / coordination network", nodes: ["donor", "screening", "inventory", "request", "advisory allocation", "dispatch"] },
  "loginsight-analyzer": { accent: 0xa78bfa, secondary: 0xc68b59, background: 0x15141b, title: "LogInsight / trace graph", nodes: ["dataset", "search", "graph", "dynamic program", "trace", "replay"] },
  "cloudresilience-commerce": { accent: 0x91a9bd, secondary: 0xc68b59, background: 0x13171b, title: "CloudResilience / service modules", nodes: ["storefront", "API", "database", "outbox", "broker", "consumer"] },
  "llm-quality-monitoring-silent-regression": { accent: 0x9a88c4, secondary: 0xc68b59, background: 0x17151b, title: "LLMQ / paired evaluation", nodes: ["baseline", "candidate", "paired scores", "confidence interval", "correction", "quality gate"] },
  "pharmastock-medicine-stock-management": { accent: 0x789a76, secondary: 0xc68b59, background: 0x141713, title: "PharmaStock / batch allocation", nodes: ["catalog", "batch", "expiry", "FEFO order", "transaction", "audit"] },
  "forgesense-industrial-intelligence": { accent: 0xc68b59, secondary: 0xe56b38, background: 0x171411, title: "ForgeSense / synthetic telemetry", nodes: ["sensor", "synthetic signal", "inference", "threshold", "alert", "operator view"] },
  "command-argument-passing-system": { accent: 0x9ea8ad, secondary: 0xc68b59, background: 0x131619, title: "CAPS / process lifecycle", nodes: ["request", "allowlist", "fork", "execvp", "waitpid", "event record"] },
};

function point(x: number, y: number, z: number) { return new Vector3(x, y, z); }

export function createProjectExhibit(canvas: HTMLCanvasElement, slug: string, initialReduced: boolean, initialActive = true): Exhibit {
  const palette = palettes[slug] ?? palettes["command-argument-passing-system"];
  const scene = new Scene();
  const background=new Color(palette.background);
  // The authored editorial artwork is the exhibit's stable backplate. Keep
  // this renderer transparent in both archive and case-study contexts so the
  // animated system path sits over that same image instead of swapping it for
  // a second unrelated scene at hydration time.
  scene.background=null;
  scene.fog=new FogExp2(background,.065);
  const camera = new PerspectiveCamera(38, 1, .1, 80);
  camera.position.set(0, .12, 6.1);
  camera.lookAt(0, 0, 0);
  const cameraRoutes: Record<string, [[number, number, number], [number, number, number], [number, number, number]]> = {
    "lifelink-blood-network": [[0, .12, 6.1], [-.62, .42, 5.6], [.48, -.18, 5.75]],
    "loginsight-analyzer": [[0, .12, 6.1], [.42, .72, 5.35], [-.38, -.22, 5.65]],
    "cloudresilience-commerce": [[0, .12, 6.1], [-.55, .28, 5.7], [.5, .12, 5.45]],
    "llm-quality-monitoring-silent-regression": [[0, .12, 6.5], [0, .68, 6.0], [0, -.3, 5.8]],
    "pharmastock-medicine-stock-management": [[0, .12, 6.1], [-.35, -.25, 5.4], [.38, .2, 5.6]],
    "forgesense-industrial-intelligence": [[0, .12, 6.1], [.65, .32, 5.7], [-.55, .08, 5.5]],
    "command-argument-passing-system": [[0, .12, 6.1], [-.48, .35, 5.45], [.5, -.15, 5.65]],
  };
  const cameraRoute = cameraRoutes[slug] ?? cameraRoutes["command-argument-passing-system"];
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setClearColor(0x000000,0);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 720 ? 1 : 1.35));
  renderer.setSize(canvas.clientWidth || 800, canvas.clientHeight || 600, false);
  canvas.dataset.renderer = "three-webgl";

  scene.add(new AmbientLight(0xe7e1d5, 1.65));
  scene.add(new HemisphereLight(0xf4eee2, 0x343638, 1.15));
  const key = new DirectionalLight(0xffead3, 4.2); key.position.set(-3, 5, 5); scene.add(key);
  const rim = new DirectionalLight(palette.accent, 2.7); rim.position.set(4, 1.5, -3); scene.add(rim);
  const bounce = new PointLight(0xffd2a4, 32, 12, 2); bounce.position.set(-2.5, 1.2, 3.8); scene.add(bounce);
  const signal = new MeshPhysicalMaterial({ color: palette.accent, emissive: palette.accent, emissiveIntensity: .22, metalness: .18, roughness: .34, clearcoat: .18 });
  const copper = new MeshPhysicalMaterial({ color: palette.secondary, emissive: palette.secondary, emissiveIntensity: .14, metalness: .5, roughness: .36 });
  const porcelain = new MeshPhysicalMaterial({ color: 0xe3ddd0, metalness: .08, roughness: .4, clearcoat: .22 });
  const titanium = new MeshPhysicalMaterial({ color: 0xb1bbc0, metalness: .42, roughness: .36 });
  const graphite = new MeshPhysicalMaterial({ color: 0x62686a, metalness: .32, roughness: .48 });
  // The exhibit occupies a dedicated visual column in case studies, so center
  // its authored system inside that frame. Archive scenes share the same rule.
  const world = new Group(); world.name = `${slug}-exhibit-geometry`; world.scale.setScalar(.82); world.position.x=0; scene.add(world);
  const nodes: Node[] = [];
  const tracks: Mesh[] = [];
  const signalRunners: Array<{ mesh: Mesh; curve: CatmullRomCurve3; index: number }> = [];
  const addMesh = (geometry: BoxGeometry | RoundedBoxGeometry | PlaneGeometry | SphereGeometry | TubeGeometry, material: MeshPhysicalMaterial, name: string, at: Vector3, scale?: Vector3) => {
    const mesh = new Mesh(geometry, material); mesh.name = name; mesh.position.copy(at); if (scale) mesh.scale.copy(scale); mesh.castShadow = false; mesh.receiveShadow = false; world.add(mesh); return mesh;
  };
  const addNode = (index: number, at: Vector3, geometry: BoxGeometry | RoundedBoxGeometry | SphereGeometry, scale: Vector3, material: MeshPhysicalMaterial) => {
    const nodeMaterial = material.clone();
    const mesh = addMesh(geometry, nodeMaterial, `${palette.nodes[index] ?? "system-node"}`, at, scale);
    nodes.push({ mesh, material: nodeMaterial, home: at.clone(), homeScale: scale.clone(), stage: Math.min(2, Math.floor(index / 2)), index });
    return mesh;
  };
  const addTrack = (a: Vector3, b: Vector3, material = copper, name = "signal-path") => {
    const curve = new CatmullRomCurve3([a, a.clone().lerp(b, .34).add(point(0, .18 * (a.x <= b.x ? 1 : -1), .12)), b]);
    const track = addMesh(new TubeGeometry(curve, 32, .018, 6, false), material, name, point(0, 0, 0));
    tracks.push(track);
    const runner = addMesh(new SphereGeometry(.052, 12, 10), signal, `${name}-moving-signal`, a.clone());
    signalRunners.push({ mesh: runner, curve, index: signalRunners.length });
  };

  // LifeLink uses an ordered workflow installation rather than the shared
  // node graph: donor → screening → inventory/request → advisory allocation → dispatch.
  // Paired vessel paths have a dark structural body and a fine copper signal inset.
  const addVessel = (points: Vector3[], name: string, width = .055) => {
    const curve = new CatmullRomCurve3(points);
    addMesh(new TubeGeometry(curve, 56, width, 10, false), signal, `${name}-crimson-vessel`, point(0,0,0));
    addMesh(new TubeGeometry(curve, 56, width * .26, 7, false), copper, `${name}-copper-inlay`, point(0,0,0));
    const runner = addMesh(new SphereGeometry(.038, 12, 10), porcelain, `${name}-signal-marker`, points[0].clone());
    signalRunners.push({ mesh: runner, curve, index: signalRunners.length });
  };

  const graph = [point(-2.2, 0, 0), point(-1.25, .75, 0), point(-1.2, -.72, 0), point(0, .85, -.25), point(.1, -.78, .18), point(1.35, .42, 0), point(2.15, -.3, -.12)];
  const boxGeo = new RoundedBoxGeometry(1, 1, .28, 3, .075);
  const sphereGeo = new SphereGeometry(.1, 20, 16);
  const shelfGeo = new RoundedBoxGeometry(1, .075, .55, 3, .035);

  // Keep the environment quiet and low in frame so each project structure can
  // own its silhouette. A shared portal/plinth made the exhibits feel like
  // seven versions of one generic gallery installation.
  const environmentMetal = new MeshPhysicalMaterial({ color: 0x777c7c, metalness: .42, roughness: .47 });
  const environmentCeramic = new MeshPhysicalMaterial({ color: 0xbcb9b0, metalness: .04, roughness: .62 });
  const environmentAccent = new MeshPhysicalMaterial({ color: palette.accent, metalness: .22, roughness: .4, emissive: palette.accent, emissiveIntensity: .07 });
  const environmentParts: Mesh[] = [];
  const addEnvironmentMesh = (geometry: BoxGeometry | RoundedBoxGeometry | PlaneGeometry | SphereGeometry | TubeGeometry, material: MeshPhysicalMaterial, name: string, at: Vector3, scale?: Vector3) => {
    const mesh=addMesh(geometry,material,name,at,scale);environmentParts.push(mesh);return mesh;
  };
  const ribGeo = new RoundedBoxGeometry(.075, 3.8, .14, 2, .025);
  // Each exhibit receives a different environmental gesture, rather than the
  // same rectangular doorway and floor frame. These are structural backdrops,
  // deliberately kept behind the system sculpture and outside its data flow.
  if (slug === "lifelink-blood-network") {
    const branches = [
      [[-.7,1.55,-1.35],[-.32,1.15,-1.15],[-.18,.65,-.9],[.15,.3,-.65]],
      [[1.12,1.62,-1.5],[1.48,1.1,-1.15],[1.66,.68,-.9],[1.92,.45,-.72]],
    ] as const;
    branches.forEach((path,index)=>addEnvironmentMesh(new TubeGeometry(new CatmullRomCurve3(path.map(([x,y,z])=>point(x,y,z))),48,.035,8,false),index?environmentAccent:signal,`lifelink-branching-vessel-${index+1}`,point(0,0,0)));
  } else if (slug === "loginsight-analyzer") {
    [-2.55,-2.12,2.12,2.55].forEach((x,index)=>{const rib=addEnvironmentMesh(ribGeo, index%2?environmentCeramic:environmentMetal,`loginsight-trace-rail-${index+1}`,point(x,.1,-1.4));rib.rotation.z=(index<2?1:-1)*(.08+index*.025);});
    const traceCurve=new CatmullRomCurve3([point(-2.7,-1.15,-1.1),point(-1.95,-.25,-1.1),point(-1.55,.55,-1.1),point(-.7,-.15,-.95),point(.1,.82,-1),point(1.05,.1,-1),point(2.25,.95,-1)]);
    addEnvironmentMesh(new TubeGeometry(traceCurve,96,.024,7,false),signal,"loginsight-execution-trace-in-environment",point(0,0,0));
  } else if (slug === "cloudresilience-commerce") {
    const bridgePath=new CatmullRomCurve3([point(-2.75,1.55,-1.55),point(-1.8,1.85,-1.5),point(-.85,1.42,-1.45),point(.1,1.83,-1.45),point(1.2,1.38,-1.5),point(2.65,1.76,-1.55)]);
    addEnvironmentMesh(new TubeGeometry(bridgePath,96,.045,8,false),environmentMetal,"cloudresilience-service-backbone",point(0,0,0));
    [-1.85,-.6,.62,1.8].forEach((x,index)=>{const post=addEnvironmentMesh(new RoundedBoxGeometry(.075,1.25,.12,2,.025),index===2?environmentAccent:environmentCeramic,`cloudresilience-service-pier-${index+1}`,point(x,.64,-1.5));post.rotation.z=(index%2?-.12:.12);});
  } else if (slug === "llm-quality-monitoring-silent-regression") {
    [-1,1].forEach((side,index)=>{const rail=addEnvironmentMesh(new RoundedBoxGeometry(4.6,.035,.06,2,.012),index?signal:copper,`llmq-comparison-datum-${index?"candidate":"baseline"}`,point(0,side*.95,-1.35));rail.material=rail.material.clone();(rail.material as MeshPhysicalMaterial).emissiveIntensity=.12;});
    for(let i=0;i<9;i++){const x=-2.25+i*.56;addEnvironmentMesh(new RoundedBoxGeometry(.025,.42+(i%3)*.16,.035,2,.01),i%2?environmentMetal:environmentCeramic,`llmq-sample-marker-${i+1}`,point(x,1.32,-1.38));}
  } else if (slug === "pharmastock-medicine-stock-management") {
    const gantry=addEnvironmentMesh(new RoundedBoxGeometry(4.7,.075,.14,2,.025),environmentMetal,"pharmastock-inventory-gantry",point(0,1.48,-.72));
    for(let i=0;i<6;i++)addEnvironmentMesh(new RoundedBoxGeometry(.035,.62,.045,2,.01),environmentAccent,`pharmastock-expiry-index-${i+1}`,point(-1.92+i*.77,1.13,-.68));
    gantry.rotation.z=-.025;
  } else if (slug === "forgesense-industrial-intelligence") {
    [-2.35,2.35].forEach((x,index)=>{const rib=addEnvironmentMesh(new RoundedBoxGeometry(.18,3.7,.42,3,.055),index?environmentMetal:graphite,`forgesense-machine-frame-${index+1}`,point(x,.12,-1.55));rib.rotation.z=index?.045:-.045;});
    const bus=new CatmullRomCurve3([point(-2.65,1.65,-.9),point(-1.65,1.15,-.9),point(-.55,1.48,-.9),point(.55,1.02,-.9),point(1.65,1.55,-.9),point(2.65,1.2,-.9)]);
    addEnvironmentMesh(new TubeGeometry(bus,96,.03,8,false),environmentAccent,"forgesense-synthetic-telemetry-bus",point(0,0,0));
  } else {
    const processPath=new CatmullRomCurve3([point(-2.6,1.55,-1.2),point(-1.65,.95,-1.1),point(-.8,.25,-1),point(0,.65,-.95),point(.72,-.2,-.9),point(1.55,-.8,-.85),point(2.55,-1.2,-.8)]);
    addEnvironmentMesh(new TubeGeometry(processPath,96,.038,8,false),environmentMetal,"caps-process-lifecycle-spine",point(0,0,0));
  }
  const environmentHomes=environmentParts.map((mesh)=>({position:mesh.position.clone(),rotation:mesh.rotation.clone()}));

  if (slug === "lifelink-blood-network") {
    // Keep the whole workflow to the right of the editorial title. The paired
    // middle branches communicate inventory availability and incoming demand.
    const donor = point(-.88,.1,.02), screening = point(-.08,.58,-.08);
    const inventory = point(.75,.84,-.12), request = point(.75,-.16,.08);
    const allocation = point(1.72,.34,-.04), dispatch = point(2.62,.34,-.14);
    const lowerJunction = point(.2,-.72,.03);
    addVessel([donor,point(-.52,.3,-.1),screening],"donor-to-screening",.062);
    addVessel([screening,point(.33,.7,-.17),inventory],"screening-to-inventory",.05);
    addVessel([screening,point(.32,.18,.12),request],"screening-to-request",.048);
    addVessel([inventory,point(1.13,.77,-.2),allocation],"inventory-to-advisory-allocation",.052);
    addVessel([request,point(1.12,.02,.12),allocation],"request-to-advisory-allocation",.047);
    addVessel([allocation,point(2.15,.35,-.12),dispatch],"allocation-to-dispatch",.06);
    addVessel([point(-.08,.42,-.42),point(.12,-.12,-.43),lowerJunction,point(.5,-.36,-.28)],"secondary-coordination-branch",.026);

    // Stations deliberately use different silhouettes: an open donor ring,
    // a guarded screening aperture, stacked inventory bars, a request frame,
    // an allocation manifold and a directional dispatch gate.
    const addRing = (at: Vector3, radius: number, material: MeshPhysicalMaterial, name: string) => {
      const ringPoints: Vector3[]=[];
      for(let i=0;i<=48;i++){const angle=i/48*Math.PI*2;ringPoints.push(point(at.x+Math.cos(angle)*radius,at.y+Math.sin(angle)*radius,at.z));}
      addMesh(new TubeGeometry(new CatmullRomCurve3(ringPoints),64,.028,8,false),material,name,point(0,0,0));
    };
    const donorNode=addNode(0,donor,new SphereGeometry(.09,20,16),point(.72,.72,.72),porcelain);
    donorNode.material.color.setHex(0xe0d4c8); addRing(donor,.24,copper,"donor-source-open-ring");
    const screen=addNode(1,screening,new RoundedBoxGeometry(.34,.42,.24,3,.1),point(1,1,.75),titanium);
    screen.rotation.z=.34;
    addRing(screening,.3,graphite,"screening-guard-aperture");

    const stock = addNode(2,inventory,new RoundedBoxGeometry(.52,.16,.34,3,.045),point(1,1,1),porcelain);
    stock.material.color.setHex(0xd6cfc2);
    for(let i=0;i<3;i++)addMesh(new RoundedBoxGeometry(.34,.045,.39,2,.018),i===2?copper:titanium,`inventory-layer-${i+1}`,point(inventory.x,inventory.y-.11+i*.105,inventory.z+.04));
    const demand=addNode(3,request,new RoundedBoxGeometry(.38,.34,.2,3,.055),point(1,1,.8),graphite);
    demand.rotation.z=-.18;
    addMesh(new RoundedBoxGeometry(.19,.035,.235,2,.014),copper,"request-record-inset",point(request.x,request.y,request.z+.12));

    const manifold=addNode(4,allocation,new RoundedBoxGeometry(.31,.31,.26,3,.07),point(1.1,1.1,.8),copper);
    manifold.rotation.z=Math.PI/4;
    addRing(allocation,.34,titanium,"advisory-allocation-control-ring");
    const gate=addNode(5,dispatch,new RoundedBoxGeometry(.55,.2,.28,3,.055),point(1,1,.8),porcelain);
    gate.rotation.z=.08;
    addMesh(new RoundedBoxGeometry(.2,.06,.31,2,.02),signal,"dispatch-gate-signal",point(dispatch.x+.16,dispatch.y,dispatch.z+.04)).rotation.z=.08;
    // A fine, non-clinical structural datum anchors the workflow in depth.
    addMesh(new RoundedBoxGeometry(3.9,.028,.045,2,.01),graphite,"workflow-depth-datum",point(.88,-1.1,-.72));
  } else if (slug === "loginsight-analyzer") {
    // A branching execution trace with a separate stack of algorithm states:
    // the shape reads as inspected paths and replayable steps, not a service map.
    const links=[[0,1],[0,2],[1,3],[1,4],[2,5],[4,6]];
    links.forEach(([a,b],index)=>addTrack(graph[a],graph[b],index===0||index===4?signal:copper,`trace-branch-${index+1}`));
    graph.slice(0,7).forEach((p,i)=>addNode(i,p,sphereGeo,point(i===0?1.45:1,i===0?1.45:1,1),i%2?porcelain:signal));
    graph.slice(0,6).forEach((p,i)=>{
      const bar=addNode(i,point(p.x,p.y-.43,-.18),boxGeo,point(.13,.42+((i*7)%4)*.1,.16),i%2?graphite:titanium);
      bar.rotation.z=-.08*i;
      const cap=addMesh(new RoundedBoxGeometry(.13,.035,.17,2,.012),i===2?signal:copper,`trace-step-${i+1}-marker`,point(p.x,p.y-.19,-.1));
      cap.rotation.z=-.08*i;
    });
  } else if (slug === "command-argument-passing-system") {
    // A structured invocation feeds one tracked child; wait/exit results return
    // to the gateway instead of branching like the LogInsight traversal tree.
    const invocation=point(-2.05,.72,.1), allowlist=point(-1.15,.25,.1), fork=point(-.2,.25,.1);
    const exec=point(.85,.83,.1), proc=point(.85,-.38,.1), result=point(2.05,.18,.1);
    [[invocation,allowlist],[allowlist,fork],[fork,exec],[fork,proc],[exec,result],[proc,result]].forEach(([a,b],index)=>addTrack(a,b,index===2||index===4?signal:copper,`process-lifecycle-${index+1}`));
    [invocation,allowlist,fork,exec,proc,result].forEach((p,i)=>{
      const frame=addNode(i,p,boxGeo,point(i===2?.78:.62,i===2?.38:.28,.7),i===3?signal:i%2?graphite:titanium);
      frame.rotation.y=i*.06;
      if(i===0){
        // Three inset argv slots make the structured request visible.
        for(let slot=0;slot<3;slot++)addMesh(new RoundedBoxGeometry(.09,.32,.045,2,.02),slot===0?copper:porcelain,`argv-slot-${slot+1}`,point(p.x-.19+slot*.19,p.y,p.z+.15));
      }
      if(i===2){
        const hinge=addMesh(new SphereGeometry(.1,16,12),copper,"fork-parent-child-hinge",point(p.x,p.y,p.z+.14));
        hinge.scale.set(1.2,1.2,.55);
      }
    });
    addMesh(new RoundedBoxGeometry(1.18,.08,.08,2,.025),environmentMetal,"waitpid-return-rail",point(1.45,-.92,-.65));
  } else if (slug === "cloudresilience-commerce") {
    const modules=[[-1.8,0,.25,.72],[-.9,.55,.62,.65],[0,-.15,.85,.7],[1,.55,.62,.65],[1.85,0,.25,.72],[0,-.95,.2,.58]] as const;
    modules.forEach(([x,y,w,h],i)=>{const cube=addNode(i,point(x,y,-.2),boxGeo,point(w,h,.9),i%2?graphite:titanium);cube.rotation.y=(i-2)*.055;});
    [[0,1],[1,2],[2,3],[3,4],[2,5]].forEach(([a,b],i)=>addTrack(point(modules[a][0],modules[a][1],.08),point(modules[b][0],modules[b][1],.08),i===4?signal:copper,"service-and-outbox-connection"));
    // The database commit and broker queue have visibly different structures:
    // stacked durable rows feed a separate asynchronous delivery lane.
    for(let row=0;row<3;row++){
      const y=-.5-row*.14;
      addMesh(new RoundedBoxGeometry(.82,.055,.48,2,.02),row===2?signal:titanium,`postgres-committed-row-${row+1}`,point(0,y,.48));
    }
    [-.35,0,.35].forEach((x,index)=>addMesh(new RoundedBoxGeometry(.14,.14,.14,2,.045),index===1?signal:copper,`rabbitmq-delivery-message-${index+1}`,point(2.35+x,-.9,.15)));
    addMesh(new RoundedBoxGeometry(1.12,.055,.06,2,.02),environmentMetal,"transactional-outbox-ledger",point(0,-1.35,-.45));
  } else if (slug === "llm-quality-monitoring-silent-regression") {
    const xs=[-2,-1.3,-.6,.1,.8,1.5,2];
    const baseline=xs.map((x,i)=>point(x,Math.sin(i*1.17)*.4-.45,-.2));
    const candidate=xs.map((x,i)=>point(x,Math.cos(i*1.03)*.38+.5,-.24));
    for(let i=0;i<xs.length-1;i++){addTrack(baseline[i],baseline[i+1],copper,"baseline-sample-path");addTrack(candidate[i],candidate[i+1],signal,"candidate-sample-path");}
    xs.forEach((x,i)=>{addNode(i,baseline[i],sphereGeo,point(1,1,1),copper);addNode(i,candidate[i],sphereGeo,point(1.2,1.2,1.2),signal);addTrack(baseline[i],candidate[i],titanium,"paired-score-difference");});
    // A confidence interval bridge and gate aperture frame the paired delta.
    addMesh(new RoundedBoxGeometry(1.3,.07,.07,2,.025),titanium,"paired-difference-confidence-interval",point(.1,.04,.18));
    addMesh(new RoundedBoxGeometry(.08,.34,.08,2,.025),copper,"confidence-interval-low-end",point(-.55,.04,.18));
    addMesh(new RoundedBoxGeometry(.08,.34,.08,2,.025),signal,"confidence-interval-high-end",point(.75,.04,.18));
    const gate=new RoundedBoxGeometry(.52,.52,.09,4,.16);
    addMesh(gate,environmentMetal,"multiple-comparison-quality-gate",point(2.35,.02,-.35));
    addMesh(new RoundedBoxGeometry(.2,.06,.12,2,.02),signal,"quality-gate-verdict",point(2.35,.02,-.28));
  } else if (slug === "pharmastock-medicine-stock-management") {
    for(let row=0;row<3;row++){
      addMesh(shelfGeo,titanium,`batch-shelf-${row}`,point(0,.76-row*.78,-.12),point(3.8,1,1));
      for(let col=0;col<5;col++){
        const i=row*5+col, x=-1.52+col*.76, z=.12+row*.04;
        const caseBox=addMesh(boxGeo,i%4===0?signal:i%3===0?copper:porcelain,`batch-${String(i+1).padStart(2,"0")}-expiry-order`,point(x,.36-row*.78,z),point(.48,.32,.38));
        nodes.push({mesh:caseBox,material:caseBox.material as MeshPhysicalMaterial,home:caseBox.position.clone(),homeScale:caseBox.scale.clone(),stage:i<5?0:i<10?1:2,index:i});
      }
    }
    addTrack(point(-1.8,-1.5,.15),point(1.8,-1.5,.15),signal,"FEFO-pick-path");
  } else {
    const base=addMesh(boxGeo,graphite,"industrial-machine-base",point(0,-1.05,-.35),point(3.6,.3,1.2));
    base.rotation.y=-.08;
    for(let i=0;i<4;i++){
      const x=-1.35+i*.9;
      const tower=addNode(i,point(x,-.1,-.2),boxGeo,point(.48,1.8+(i%2)*.3,.6),i===2?copper:graphite);tower.rotation.y=i*.04;
      const sensor=addNode(i+2,point(x,.85+(i%2)*.15,.18),sphereGeo,point(1.45,1.45,1.45),signal);
      addTrack(point(x,-.8,.15),sensor.position,copper,"synthetic-telemetry-channel");
    }
    addTrack(point(-1.8,1.25,-.1),point(1.8,1.25,-.1),signal,"synthetic-telemetry-bus");
  }

  const pointer = { x: 0, y: 0 }, goal = { x: 0, y: 0 };
  let stage = 0, reduced = initialReduced, active = initialActive, tabVisible = document.visibilityState === "visible", contextAvailable = true, disposed = false;
  const resize = () => { const width=Math.max(1,canvas.clientWidth||800),height=Math.max(1,canvas.clientHeight||600);renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio||1,width<620?1:1.35));renderer.render(scene,camera); };
  const observer = new ResizeObserver(resize); observer.observe(canvas);
  const syncDiagnostics = () => {
    canvas.dataset.geometryState = nodes.slice(0, 4).map(({ mesh }) =>
      `${mesh.position.x.toFixed(2)},${mesh.position.y.toFixed(2)},${mesh.position.z.toFixed(2)}`,
    ).join(";");
    canvas.dataset.activeSignals = String(stage === 1 ? signalRunners.length : 0);
    canvas.dataset.sceneState = palette.nodes[Math.min(stage * 2, palette.nodes.length - 1)];
    canvas.dataset.stage = String(stage);
    canvas.dataset.cameraTarget = cameraRoute[stage].map((value) => value.toFixed(2)).join(",");
  };
  const frame = (ms: number) => {
    if(disposed)return;
    const seconds=ms*.001;
    camera.position.lerp(point(...cameraRoute[stage]), reduced ? 1 : .055);
    camera.lookAt(0, stage === 1 ? .08 : 0, 0);
    pointer.x+=(goal.x-pointer.x)*.045;pointer.y+=(goal.y-pointer.y)*.045;
    world.rotation.y=pointer.x*.17+Math.sin(seconds*.18)*.025;
    world.rotation.x=-pointer.y*.1;
    world.position.y=Math.sin(seconds*.42)*.025;
    environmentParts.forEach((mesh,index)=>{
      const home=environmentHomes[index], spread=stage===2?(home.position.x<-.1?-.12:home.position.x>.1?.12:(index%2?-.12:.12)):0;
      mesh.position.set(home.position.x+spread,home.position.y+(stage===1?.035:0)+Math.sin(seconds*.35+index*.4)*.008,home.position.z+(stage===2?.12:0));
      mesh.rotation.set(home.rotation.x,home.rotation.y,home.rotation.z+(stage===1?(index%2?-.035:.035):0));
    });
    for(const node of nodes){
      const active=node.stage===stage;
      const phase=seconds*.8+node.index*.61;
      const deployed=stage===2;
      const spread=deployed?((node.index%2===0?-1:1)*(.12+Math.floor(node.index/2)*.035)):0;
      node.mesh.position.set(node.home.x+spread,node.home.y+(active?.13:0)+(reduced?0:Math.sin(phase)*.009),node.home.z+(deployed?.16:0));
      node.mesh.rotation.y=deployed?(node.index%2?-.18:.18):0;
      const size=deployed?.88:active?1.14:1;
      node.mesh.scale.set(node.homeScale.x*size,node.homeScale.y*size,node.homeScale.z*size);
      node.material.emissiveIntensity=deployed?.3:active?.55:.055;
    }
    tracks.forEach((track,index)=>{
      const deployed=stage===2;
      track.scale.setScalar(deployed?.68:1);
      (track.material as MeshPhysicalMaterial).emissiveIntensity=stage===1?.75:stage===0?.12:.22;
      track.visible=stage!==2||index%2===0;
    });
    signalRunners.forEach(({mesh,curve,index})=>{
      mesh.visible=stage===1;
      const travel=((seconds*.12+index*.19)%1+1)%1;
      mesh.position.copy(curve.getPointAt(travel));
    });
    renderer.render(scene,camera);
  };
  const syncLoop = () => renderer.setAnimationLoop(active && tabVisible && contextAvailable && !reduced ? frame : null);
  const onVisibilityChange = () => { tabVisible=document.visibilityState==="visible";syncLoop();canvas.dataset.activeLoop=String(active&&tabVisible&&contextAvailable&&!reduced);if(tabVisible&&active&&contextAvailable)frame(performance.now()); };
  const onContextLost = (event: Event) => { event.preventDefault(); contextAvailable=false;syncLoop();canvas.dataset.context="lost";canvas.dataset.activeLoop="false";canvas.style.opacity="0"; };
  const onContextRestored = () => { contextAvailable=true;canvas.dataset.context="restored";canvas.style.opacity="";syncLoop();canvas.dataset.activeLoop=String(active&&tabVisible&&!reduced);if(active&&tabVisible)frame(performance.now()); };
  document.addEventListener("visibilitychange",onVisibilityChange);
  canvas.addEventListener("webglcontextlost",onContextLost);
  canvas.addEventListener("webglcontextrestored",onContextRestored);
  canvas.dataset.context="ready";
  syncDiagnostics();
  canvas.dataset.activeLoop=String(active&&tabVisible&&contextAvailable&&!reduced);
  renderer.setAnimationLoop(active&&tabVisible&&contextAvailable&&!reduced?frame:null);resize();
  return {
    setStage(value){stage=((value%3)+3)%3;frame(reduced?0:performance.now());syncDiagnostics();},
    setPointer(x,y){goal.x=Math.max(-1,Math.min(1,x));goal.y=Math.max(-1,Math.min(1,y)); if(x===0&&y===0){world.rotation.set(0,0,0);renderer.render(scene,camera);}},
    setReduced(value){reduced=value;syncLoop();canvas.dataset.activeLoop=String(active&&tabVisible&&contextAvailable&&!reduced);if(reduced)frame(0);},
    setActive(value){active=value;syncLoop();canvas.dataset.activeLoop=String(active&&tabVisible&&contextAvailable&&!reduced);if(active&&contextAvailable)frame(reduced?0:performance.now());},
    dispose(){disposed=true;document.removeEventListener("visibilitychange",onVisibilityChange);canvas.removeEventListener("webglcontextlost",onContextLost);canvas.removeEventListener("webglcontextrestored",onContextRestored);renderer.setAnimationLoop(null);scene.traverse((item)=>{if(item instanceof Mesh){item.geometry.dispose();const material=item.material;if(Array.isArray(material))material.forEach((part)=>part.dispose());else material.dispose();}});renderer.dispose();},
  };
}
