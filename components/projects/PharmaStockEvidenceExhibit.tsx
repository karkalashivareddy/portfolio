"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import styles from "./PharmaStockEvidenceExhibit.module.css";

const operations = [
  { id: "sale", label: "Sale", title: "Allocate by FEFO", event: "A sale requests stock across medicine batches.", rule: "The API allocates eligible stock by first expiry, first out and refuses expired stock.", commit: "Batch quantities, sale record, and audit entry are written in the transaction.", failure: "A rejected write rolls back inventory and leaves no audit row.", path: ["Sale request", "Eligibility check", "Expiry order", "First eligible"] },
  { id: "purchase", label: "Purchase", title: "Record incoming stock", event: "A purchase adds stock through the API.", rule: "Stock mutations use a MongoDB replica-set transaction; direct quantity writes over HTTP are refused.", commit: "The inventory change and its audit entry share the transaction boundary.", failure: "A mid-operation failure is covered by rollback tests.", path: ["Purchase request", "Server rule", "Replica-set transaction", "Stock + audit"] },
  { id: "refund", label: "Refund", title: "Return allocated units", event: "A refund references the batches used by the original allocation.", rule: "A batch cannot be reassigned away from its recorded ledger.", commit: "The refund and stock return remain part of the transactional stock workflow.", failure: "The project documents a rollback path for rejected stock mutations.", path: ["Original sale", "Batch ledger", "Refund transaction", "Returned stock"] },
  { id: "adjustment", label: "Adjustment", title: "Keep stock changes auditable", event: "An authorized adjustment changes stock through the API.", rule: "Role checks are enforced server-side; direct batch quantity writes are refused.", commit: "The audit record is written in the same transaction as the stock mutation.", failure: "Transaction failure rolls back the mutation and audit record together.", path: ["Role check", "Adjustment request", "Stock mutation", "Audit record"] },
] as const;

export interface PharmaStockEvidenceExhibitProps { sourceHref?: string; }

export default function PharmaStockEvidenceExhibit({ sourceHref = "https://github.com/karkalashivareddy/DataBase-System-and-Distributed-Backend-Development" }: PharmaStockEvidenceExhibitProps) {
  const [selected, setSelected] = useState(0);
  const operation = operations[selected];
  return <section className={styles.exhibit} aria-labelledby="pharmastock-evidence-title">
    <header className={styles.header}><div><p className={styles.eyebrow}>Inventory integrity · academic course project</p><h2 id="pharmastock-evidence-title">A stock change is a ledger change.</h2></div><p>Choose an operation to inspect the documented rule and transaction boundary. This is a static walkthrough, not a live inventory system.</p></header>
    <div className={styles.workbench}>
      <nav className={styles.operationNav} aria-label="Stock operations"><p>Inspect operation</p>{operations.map((item,index)=><button key={item.id} type="button" aria-pressed={selected===index} aria-controls="pharmastock-operation-detail" onClick={()=>setSelected(index)}><span>0{index+1}</span>{item.label}</button>)}</nav>
      <div className={styles.ledgerMap} data-operation={operation.id} aria-label={`${operation.label} path: ${operation.path.join(", then ")}`}>
        <p>Stock mutation / {operation.label}</p>
        <ol>{operation.path.map((step,index)=><li key={step}><span>{String(index+1).padStart(2,"0")}</span><strong>{step}</strong></li>)}</ol>
      </div>
      <div className={styles.record} id="pharmastock-operation-detail" aria-live="polite" aria-atomic="true"><div className={styles.recordHead}><span>Documented rule / {operation.label}</span><h3>{operation.title}</h3><p>{operation.event}</p></div><ol className={styles.sequence}><li><span>01 / Request</span><p>{operation.event}</p></li><li><span>02 / API rule</span><p>{operation.rule}</p></li><li><span>03 / Transaction</span><p>{operation.commit}</p></li></ol><div className={styles.rollback}><span>Failure behavior</span><p>{operation.failure}</p></div></div>
    </div>
    <footer className={styles.footer}><p>Local academic system · replica set required · demo authentication · no production users or deployment.</p><a href={sourceHref} target="_blank" rel="noopener noreferrer">Inspect source <ArrowUpRight size={16} aria-hidden="true"/></a></footer>
  </section>;
}
