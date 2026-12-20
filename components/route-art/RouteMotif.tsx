import styles from "./RouteMotif.module.css";

type Kind = "about" | "journey" | "learning" | "systems" | "contact";

const labels: Record<Kind, string> = {
  about: "An instrument for engineering practice",
  journey: "A route that changes as it moves",
  learning: "Knowledge assembled one module at a time",
  systems: "Connected layers, distinct responsibilities",
  contact: "A signal carried beyond its origin",
};

function Drawing({ kind }: { kind: Kind }) {
  switch (kind) {
    case "about":
      return (
        <svg viewBox="0 0 520 360" fill="none" focusable="false">
          <path className={styles.aboutShadow} d="m70 302 180-42 205 38-183 45L70 302Z" />
          <path className={styles.aboutSide} d="m111 229 37-23 207 12 49 24-39 23-210-16-44-20Z" />
          <path className={styles.aboutBody} d="m111 219 38-32c49-38 136-45 216-13l39 31-45 23c-82-27-154-21-209 16l-39-25Z" />
          <path className={styles.aboutSeam} d="m111 219 39 25m215-70 39 31m-216 16 5 47m166-104-3 35" />
          <path className={styles.aboutSide} d="m139 279 35-22 174 15 39 22-37 21-176-17-35-19Z" />
          <path className={styles.aboutBody} d="m139 270 36-28c49-31 112-31 172-8l40 30-39 19c-66-20-121-15-174 12l-35-25Z" />
          <path className={styles.aboutSeam} d="m175 242 0 15m172-23 0 23" />
          <path className={styles.copper} d="m248 177 35-86 83-52 12 17-70 55-38 78Z" />
          <path className={styles.armJoint} d="m274 113 18-8 20 14-18 14-20-20Z" />
          <path className={styles.gripper} d="m359 40 31-13 36 18-28 19-17-8-9 25-10-4 3-21-20 17-8-7 23-26Z" />
          <path className={styles.counterline} d="m394 69 17 71" />
          <path className={styles.counterweight} d="m397 139 32-4 17 43-34 8-15-47Z" />
          <path className={styles.counterband} d="m399 153 34-5 5 12-34 6-5-13Z" />
          <path className={styles.aboutSpine} d="m224 129 27-7 19 174-35 8-11-175Z" />
          <path className={styles.fine} d="m86 179 23-8m306 112 31 13M119 302l-30 15m310-247 29-20" />
          <circle className={styles.pin} cx="149" cy="187" r="3" /><circle className={styles.pin} cx="365" cy="174" r="3" />
        </svg>
      );
    case "journey":
      return (
        <svg viewBox="0 0 520 360" fill="none" focusable="false">
          <path className={styles.routeTrack} d="M38 273c68-15 35-105 108-111s67 98 139 72 40-133 111-140 64 60 94 32" />
          <path className={styles.routeFlow} d="M38 273c68-15 35-105 108-111s67 98 139 72 40-133 111-140 64 60 94 32" />
          <path className={styles.routeBranch} d="m146 162-34-58m172 130 31 76m47-216-23-53" />
          <path className={styles.routeBranchFine} d="m113 104-27-7m229 213 26 13m-49-83 52-18m71-128 28 14" />
          <g className={styles.milestone}><circle cx="146" cy="162" r="13"/><circle cx="146" cy="162" r="4"/></g>
          <g className={`${styles.milestone} ${styles.milestoneTwo}`}><circle cx="285" cy="234" r="13"/><circle cx="285" cy="234" r="4"/></g>
          <g className={`${styles.milestone} ${styles.milestoneThree}`}><circle cx="396" cy="94" r="13"/><circle cx="396" cy="94" r="4"/></g>
          <path className={styles.routeTick} d="M48 301h61m242-211h48M96 77v15m216 199v17" />
        </svg>
      );
    case "learning":
      return (
        <svg viewBox="0 0 520 360" fill="none" focusable="false">
          <path className={styles.moduleBase} d="M77 270h365l-42 39H113l-36-39Z" />
          <path className={styles.moduleTop} d="m112 220 78-43 77 42-78 45-77-44Z" />
          <path className={styles.moduleSide} d="m189 177 1 87 77-45v-85l-78 43Z" />
          <path className={styles.moduleTop} d="m235 149 76-43 78 42-78 45-76-44Z" />
          <path className={styles.moduleSide} d="m311 106 0 87 78-45v-85l-78 43Z" />
          <path className={styles.moduleTop} d="m276 229 58-33 58 32-58 34-58-33Z" />
          <path className={styles.moduleSide} d="m334 196 0 66 58-34v-66l-58 34Z" />
          <path className={styles.moduleConnector} d="m190 177 0-34 121-69 0 32m-122 181v-20l145-83" />
          <circle className={styles.modulePoint} cx="190" cy="143" r="5"/><circle className={styles.modulePoint} cx="311" cy="74" r="5"/>
          <path className={styles.moduleGrid} d="M92 291h335m-306 10h278" />
        </svg>
      );
    case "systems":
      return (
        <svg viewBox="0 0 520 360" fill="none" focusable="false">
          <path className={styles.systemLink} d="M110 91 257 67l147 64-28 120-131 49-133-70-2-139Z" />
          <path className={styles.systemLinkInner} d="m110 91 135 73 159-33m-159 33v136m0-136L112 230m133-66 131 87" />
          <path className={styles.systemFlow} d="M110 91 245 164l159-33m-159 33v136" />
          <path className={styles.systemBox} d="m75 74 36-19 37 19v39l-37 20-36-20V74Z" />
          <path className={styles.systemBoxAlt} d="m220 48 37-19 37 19v39l-37 20-37-20V48Z" />
          <path className={styles.systemBox} d="m368 116 37-20 37 20v39l-37 20-37-20v-39Z" />
          <path className={styles.systemBoxAlt} d="m208 279 37-20 37 20v39l-37 20-37-20v-39Z" />
          <path className={styles.systemBox} d="m76 210 37-20 37 20v39l-37 20-37-20v-39Z" />
          <circle className={styles.systemNode} cx="245" cy="164" r="8"/><circle className={styles.systemNode} cx="376" cy="251" r="6"/>
        </svg>
      );
    case "contact":
      return (
        <svg viewBox="0 0 520 360" fill="none" focusable="false">
          <path className={styles.signalOrigin} d="M48 181h107" />
          <path className={styles.signalBody} d="M154 181h84m0 0 60-62m-60 62 60 62m-60-62h146" />
          <path className={styles.signalOuter} d="M237 181c34-34 34-96 0-130m0 130c34 34 34 96 0 130m65-130c68-62 68-178 0-224m0 224c68 62 68 178 0 224" />
          <path className={styles.signalOuterTwo} d="M273 181c44-49 44-130 0-181m0 181c44 49 44 130 0 181" />
          <circle className={styles.signalSource} cx="154" cy="181" r="10" />
          <circle className={styles.signalEcho} cx="302" cy="119" r="5"/><circle className={styles.signalEcho} cx="302" cy="243" r="5"/>
          <path className={styles.signalLabel} d="M47 160v42m421-68v95m-19-48h38" />
        </svg>
      );
  }
}

export default function RouteMotif({ kind }: { kind: Kind }) {
  return (
    <div className={`${styles.motif} ${styles[kind]}`} aria-hidden="true">
      <Drawing kind={kind} />
      <span>{labels[kind]}</span>
    </div>
  );
}
