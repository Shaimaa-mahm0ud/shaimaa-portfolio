export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  image: string | null;
};

export const certificates: Certificate[] = [
  { id: "amazon-junior-developer", year: "2026", title: "Amazon Junior Software Developer Professional Certificate", issuer: "Coursera", image: null },
  { id: "mean-nti", year: "2026", title: "MEAN Stack Web Development Training", issuer: "NTI", image: "/certificates/NTI-Mean-crt.png"  },
  { id: "web-bootcamp", year: "2026", title: "Web Front-End Development", issuer: "Udemy", image: "/certificates/Udemy-frontend.jpg" },
  { id: "hcia-ai", year: "2025", title: "Huawei Certified ICT Associate — Artificial Intelligence (HCIA-AI)", issuer: "Huawei", image: "/certificates/Huawei-AI-crt.png" },
];
