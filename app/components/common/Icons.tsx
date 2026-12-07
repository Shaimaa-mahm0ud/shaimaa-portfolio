const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const MailIcon = () => (
  <svg {...base}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
);
export const LinkedInIcon = () => (
  <svg {...base}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v6M8 7.5v.01M12 17v-6M12 14a2.5 2.5 0 0 1 5 0v3" /></svg>
);
export const GitHubIcon = () => (
  <svg {...base}><path d="M9 19c-4 1.4-4-2-6-2.5M15 22v-3.5c0-1 .1-1.4-.5-2 2.800-.3 5.500-1.4 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V22" /></svg>
);
export const DownloadIcon = () => (
  <svg {...base}><path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14" /></svg>
);
