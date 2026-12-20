import type { Project } from "../../lib/types";

function Dot({ className = "" }: { className?: string }) {
  return <span className={`case-dot ${className}`} aria-hidden="true" />;
}

function PharmaVisual() {
  return (
    <div className="case-visual case-visual-pharma" role="img" aria-label="PharmaStock system visualization showing the React client, Express API with server-side role checks, MongoDB replica-set transactions, and analytics">
      <div className="case-visual-topline"><span>SYSTEM VISUALIZATION</span><span>FLOW / 01</span></div>
      <div className="pharma-rings" aria-hidden="true"><i /><i /><i /></div>
      <div className="pharma-node pharma-node-core"><Dot /><strong>PHARMA<br />STOCK</strong><small>inventory system</small></div>
      <div className="pharma-node pharma-node-react"><Dot /><strong>REACT / VITE</strong><small>17-page SPA · RBAC</small></div>
      <div className="pharma-node pharma-node-api"><Dot /><strong>EXPRESS API</strong><small>JWT · server-side RBAC</small></div>
      <div className="pharma-node pharma-node-db"><Dot /><strong>MONGODB</strong><small>replica-set transactions</small></div>
      <div className="pharma-node pharma-node-analytics"><Dot /><strong>RECHARTS</strong><small>alerts + derived data</small></div>
      <svg className="case-connectors" viewBox="0 0 800 480" fill="none" aria-hidden="true">
        <path d="M185 108 C280 154 294 192 350 224" />
        <path d="M185 372 C278 327 302 289 350 254" />
        <path d="M450 244 C528 202 563 148 616 110" />
        <path d="M448 266 C522 302 568 340 618 370" />
      </svg>
      <div className="case-visual-foot"><span>FEFO ALLOCATION</span><span>AUDIT TRAIL IN THE SAME TRANSACTION</span></div>
    </div>
  );
}

function CommandVisual() {
  return (
    <div className="case-visual case-visual-command" role="img" aria-label="CAPS process lifecycle: the browser posts structured argv, a Fastify gateway spawns the C engine, which forks, execs the verified binary, samples /proc for the tracked child, and waits">
      <div className="case-visual-topline"><span>REAL PROCESS LIFECYCLE</span><span>C11 / POSIX</span></div>
      <div className="terminal-command"><span>$</span> caps --monitor --json /usr/bin/echo &quot;Hello CAPS&quot;</div>
      <div className="process-track">
        <div className="process-node process-parent"><small>01 / GATEWAY</small><strong>FASTIFY</strong><em>validate argv</em></div>
        <div className="process-arrow">fork()</div>
        <div className="process-split"><div className="process-node"><small>02 / CAPS ENGINE</small><strong>execvp()</strong><em>verified abs path</em></div><div className="process-node process-program"><small>03 / TARGET</small><strong>RUNNING</strong><em>/proc sampled</em></div></div>
        <div className="process-arrow process-arrow-back">waitpid()</div>
        <div className="process-node process-parent process-sync"><small>04 / GATEWAY</small><strong>SYNCHRONIZED</strong><em>WIFEXITED / WIFSIGNALED</em></div>
      </div>
      <div className="case-visual-foot"><span>IMPLEMENTED AND TESTED</span><span>ONE TRACKED CHILD</span></div>
    </div>
  );
}

function ForgeSenseVisual() {
  return (
    <div className="case-visual case-visual-forgesense" role="img" aria-label="ForgeSense system visualization showing synthetic telemetry moving through Kafka to Spring Boot services and a FastAPI inference service before appearing in an operator view. The data is simulated, not collected from a real plant.">
      <div className="case-visual-topline"><span>SYSTEM VISUALIZATION</span><span>SYNTHETIC INPUT</span></div>
      <div className="forge-flow">
        <div><small>01 / SOURCE</small><strong>SIMULATOR</strong><em>generated telemetry</em></div>
        <i aria-hidden="true" />
        <div><small>02 / STREAM</small><strong>KAFKA</strong><em>event pathway</em></div>
        <i aria-hidden="true" />
        <div><small>03 / SERVICES</small><strong>SPRING + FASTAPI</strong><em>state + inference</em></div>
        <i aria-hidden="true" />
        <div><small>04 / VIEW</small><strong>OPERATOR UI</strong><em>alerts + workflows</em></div>
      </div>
      <div className="case-visual-foot"><span>SIMULATED TELEMETRY</span><span>NO LIVE PLANT VALIDATION</span></div>
    </div>
  );
}

function LogInsightVisual() {
  return (
    <div className="case-visual case-visual-loginsight" role="img" aria-label="LogInsight dataset replay path through Java algorithm engines, selected step traces, and a React trace view. It does not ingest external live telemetry.">
      <div className="case-visual-topline"><span>SYSTEM VISUALIZATION</span><span>DATASET / REPLAY</span></div>
      <div className="loginsight-flow">
        <div><small>01 / INPUT</small><strong>LOG DATASET</strong><em>local project data</em></div>
        <i aria-hidden="true" />
        <div><small>02 / EXECUTION</small><strong>JAVA DSA ENGINES</strong><em>graph · search · DP</em></div>
        <i aria-hidden="true" />
        <div><small>03 / TRACE</small><strong>SELECTED STEPS</strong><em>inspectable state</em></div>
        <i aria-hidden="true" />
        <div><small>04 / VIEW</small><strong>REACT REPLAY</strong><em>result + sequence</em></div>
      </div>
      <div className="case-visual-foot"><span>IN-MEMORY PROJECT STATE</span><span>NO EXTERNAL LIVE TELEMETRY</span></div>
    </div>
  );
}

function LifeLinkVisual() {
  return <div className="case-visual case-visual-lifelink" role="img" aria-label="Illustrative LifeLink workflow: donor appointment and screening connect to organization-scoped inventory, an emergency request, advisory allocation and dispatch. Not an application screenshot; allocation is not clinically validated.">
    <div className="case-visual-topline"><span>DOCUMENTED WORKFLOW / ILLUSTRATION</span><span>ADVISORY ALLOCATION</span></div>
    <svg className="lifelink-river" viewBox="0 0 800 420" fill="none" aria-hidden="true"><path d="M82 212h130c54 0 55-104 110-104s56 104 110 104h112c53 0 58-78 108-78h65M82 212h130c54 0 55 104 110 104s56-104 110-104h112c53 0 58 78 108 78h65"/><path className="life-pulse" d="M82 212h130c54 0 55-104 110-104s56 104 110 104h112c53 0 58-78 108-78h65"/></svg>
    <div className="life-nodes"><div><small>01 / DONOR</small><strong>Appointment</strong><span>consent + screening</span></div><div><small>02 / ORGANIZATION</small><strong>Inventory</strong><span>scoped stock</span></div><div><small>03 / REQUEST</small><strong>Allocation</strong><span>advisory suggestion</span></div><div><small>04 / HANDOFF</small><strong>Dispatch</strong><span>tracked delivery</span></div></div>
    <div className="case-visual-foot"><span>ACADEMIC LOCAL DEMO</span><span>NOT A CLINICAL DECISION SYSTEM</span></div>
  </div>;
}

function CloudResilienceVisual() {
  return <div className="case-visual case-visual-cloudresilience" role="img" aria-label="CloudResilience architecture illustration: a commerce transaction records business state and an outbox in PostgreSQL, then a publisher delivers an at-least-once event to RabbitMQ. Payment is simulated; this is a local team project, not a cloud deployment.">
    <div className="case-visual-topline"><span>TRANSACTION / DELIVERY BOUNDARY</span><span>TEAM PROJECT</span></div>
    <div className="cloud-sequence"><div><small>REQUEST</small><strong>SPRING BOOT</strong><span>validate + authorize</span></div><i/><div className="cloud-db"><small>ONE COMMIT</small><strong>POSTGRESQL</strong><span>business row + outbox row</span></div><i/><div><small>ASYNC</small><strong>RABBITMQ</strong><span>at-least-once delivery</span></div></div>
    <div className="cloud-notes"><span>REDIS / SERVER SESSIONS</span><span>PAYMENT / SIMULATED</span><span>DEPLOYMENT / LOCAL COMPOSE</span></div>
    <div className="case-visual-foot"><span>OUTBOX ≠ EXACTLY ONCE</span><span>RECOVERY OBJECTIVES UNMEASURED</span></div>
  </div>;
}

function LlmQualityVisual() {
  return <div className="case-visual case-visual-llmq" role="img" aria-label="LLMQ evaluation illustration: paired baseline and candidate scores feed confidence intervals, multiple-comparison correction and a quality-gate verdict. Not a live model benchmark or application screenshot.">
    <div className="case-visual-topline"><span>PAIRED EVALUATION / CONCEPTUAL VIEW</span><span>V0.1.0</span></div>
    <div className="llmq-surface"><div className="llmq-series"><small>BASELINE</small>{[38,61,45,72,56,82,52,68].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}<span>paired samples</span></div><div className="llmq-compare"><span>Δ</span><b>CI</b><i/><small>paired difference</small></div><div className="llmq-series llmq-candidate"><small>CANDIDATE</small>{[52,48,67,54,76,61,46,73].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}<span>paired samples</span></div></div>
    <div className="llmq-gates"><span>MCNEMAR</span><span>BOOTSTRAP CI</span><span>HOLM CORRECTION</span><span>POWER CHECK</span></div>
    <div className="case-visual-foot"><span>MOCK PROVIDER IS DETERMINISTIC</span><span>WEBHOOK DELIVERY NOT IMPLEMENTED</span></div>
  </div>;
}

function HospitalVisual() {
  const beds = ["AVAILABLE", "OCCUPIED", "AVAILABLE", "STATUS", "OCCUPIED", "AVAILABLE", "STATUS", "OCCUPIED"];
  return (
    <div className="case-visual case-visual-hospital" role="img" aria-label="Generated hospital bed system visualization showing bed states connected to a REST API and MySQL">
      <div className="case-visual-topline"><span>GENERATED SYSTEM VISUALIZATION</span><span>BED STATUS / LIVE VIEW</span></div>
      <div className="hospital-layout"><div className="bed-field">{beds.map((bed, index) => <div key={`${bed}-${index}`} className={`bed-unit bed-${bed.toLowerCase()}`}><span>BED {String(index + 1).padStart(2, "0")}</span><strong>{bed}</strong></div>)}</div><div className="hospital-spine"><span>REST API</span><i /><span>EXPRESS</span><i /><span>MYSQL</span></div></div>
      <div className="case-visual-foot"><span>REACT + VANILLA CLIENTS</span><span>CRUD /api/beds</span></div>
    </div>
  );
}

function DsaVisual() {
  return (
    <div className="case-visual case-visual-dsa" role="img" aria-label="Illustrative Java algorithm examples: inserting 30, 20 and 10 into an AVL tree then rotating to root 20; scanning sorted values 12 through 36 for the range 18 to 30; and a weighted four-node graph whose Prim minimum spanning tree uses A–B 2, B–C 1 and C–D 3 instead of A–C 5 and B–D 4">
      <div className="case-visual-topline"><span>GENERATED ALGORITHM VISUALIZATION</span><span>JAVA / DSA</span></div>
      <div className="dsa-map">
        <div className="dsa-row">
          <div><b>AVL INSERTION</b><small>30, 20, 10 → right rotation</small></div>
          <svg viewBox="0 0 360 96" aria-hidden="true"><path d="M180 25 90 72M180 25 270 72"/><circle cx="180" cy="22" r="16"/><circle cx="88" cy="74" r="16"/><circle cx="272" cy="74" r="16"/><text x="180" y="27">20</text><text x="88" y="79">10</text><text x="272" y="79">30</text></svg>
        </div>
        <div className="dsa-row">
          <div><b>RANGE SCAN</b><small>sorted values · [18, 30]</small></div>
          <svg viewBox="0 0 360 96" aria-hidden="true"><path className="dsa-range" d="M80 50H280"/><g><rect x="34" y="34" width="52" height="32"/><rect className="dsa-selected" x="91" y="34" width="52" height="32"/><rect className="dsa-selected" x="148" y="34" width="52" height="32"/><rect className="dsa-selected" x="205" y="34" width="52" height="32"/><rect x="262" y="34" width="52" height="32"/></g><text x="60" y="55">12</text><text x="117" y="55">18</text><text x="174" y="55">24</text><text x="231" y="55">30</text><text x="288" y="55">36</text></svg>
        </div>
        <div className="dsa-row">
          <div><b>PRIM&apos;S MST</b><small>one valid 4-node example</small></div>
          <svg viewBox="0 0 360 96" aria-hidden="true"><path className="dsa-mst" d="M55 24 145 70M145 70 238 24M238 24 320 70"/><path className="dsa-extra" d="M55 24 238 24M145 70 320 70"/><circle cx="55" cy="24" r="15"/><circle cx="145" cy="70" r="15"/><circle cx="238" cy="24" r="15"/><circle cx="320" cy="70" r="15"/><text x="55" y="29">A</text><text x="145" y="75">B</text><text x="238" y="29">C</text><text x="320" y="75">D</text><text className="dsa-weight" x="100" y="41">2</text><text className="dsa-weight" x="146" y="13">5</text><text className="dsa-weight" x="190" y="40">1</text><text className="dsa-weight" x="232" y="84">4</text><text className="dsa-weight" x="281" y="43">3</text></svg>
        </div>
      </div>
      <div className="case-visual-foot"><span>ILLUSTRATIVE INPUTS</span><span>NOT PROJECT DATA</span></div>
    </div>
  );
}

function FwdVisual() {
  return <div className="case-visual case-visual-fwd" role="img" aria-label="Generated coursework visual showing HTML, CSS, JavaScript and Java layers"><div className="case-visual-topline"><span>GENERATED COURSEWORK VISUALIZATION</span><span>FWD</span></div><div className="fwd-stack"><span>HTML</span><span>CSS</span><span>JAVASCRIPT</span><span>JAVA</span></div><div className="case-visual-foot"><span>SMALL, TRACEABLE BUILDS</span><span>ACADEMIC SCOPE</span></div></div>;
}

export default function CaseStudyVisual({ project }: { project: Project }) {
  switch (project.slug) {
    case "lifelink-blood-network": return <LifeLinkVisual />;
    case "cloudresilience-commerce": return <CloudResilienceVisual />;
    case "llm-quality-monitoring-silent-regression": return <LlmQualityVisual />;
    case "pharmastock-medicine-stock-management": return <PharmaVisual />;
    case "command-argument-passing-system": return <CommandVisual />;
    case "forgesense-industrial-intelligence": return <ForgeSenseVisual />;
    case "loginsight-analyzer": return <LogInsightVisual />;
    case "hospital-bed-management-system": return <HospitalVisual />;
    case "dsa2-java-projects": return <DsaVisual />;
    default: return <FwdVisual />;
  }
}
