"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Certificate } from "../../data/certificates";
import Reveal from "../common/Reveal";
import styles from "./Certificates.module.css";

function Preview({ item }: { item: Certificate }) {
  if (item.image) {
    return <Image src={item.image} alt={`${item.title}, issued by ${item.issuer}`} fill sizes="(max-width: 900px) 94vw, 860px" />;
  }
  return <span className={styles.placeholder}>Certificate image not added yet</span>;
}

export default function CertificateGallery({ items }: { items: Certificate[] }) {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!selected) return;
    if (!dialog.current?.open) dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [selected]);

  const close = () => dialog.current?.close();

  return (
    <>
      <ol className={styles.timeline}>
        {items.map((item, index) => (
          <li key={item.id}>
            <Reveal delay={(index % 3) * 90}>
              <button type="button" className={styles.entry} onClick={() => setSelected(item)} aria-haspopup="dialog">
                <span className={styles.year}>{item.year}</span>
                <span className={styles.title}>{item.title}</span>
                <span className={styles.issuer}>{item.issuer}</span>
                <span className={styles.action}>View Certificate</span>
              </button>
            </Reveal>
          </li>
        ))}
      </ol>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="certificate-dialog-title"
        onClose={() => setSelected(null)}
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        {selected && (
          <div className={styles.modal}>
            <div className={styles.modalHead}>
              <div>
                <h3 id="certificate-dialog-title">{selected.title}</h3>
                <p>{selected.issuer}</p>
              </div>
              <button type="button" className="button" onClick={close}>Close</button>
            </div>
            <div className={styles.large}>
              <Preview item={selected} />
            </div>
            {selected.url && (
              <a href={selected.url} target="_blank" rel="noopener noreferrer" className={styles.verify}>
                Verify with the issuer
              </a>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
