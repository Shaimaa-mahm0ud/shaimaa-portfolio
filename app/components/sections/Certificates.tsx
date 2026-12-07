import { certificates } from "../../data/certificates";
import Reveal from "../common/Reveal";
import CertificateGallery from "./CertificateGallery";

export default function Certificates() {
  return (
    <section id="certificates" className="section" aria-labelledby="certificates-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="certificates-title">Certifications and training</h2>
        </Reveal>
        <CertificateGallery items={certificates} />
      </div>
    </section>
  );
}
