export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  code?: string;
  image: string;
  href: string;
};

export const certificates: Certificate[] = [
  {
    title: "Generative AI Leader Certification",
    issuer: "Google Cloud",
    date: "April 2026",
    image:
      "/assets/certificates/generative-ai-leader-certification/generative-ai-leader-certification.png",
    href: "https://www.credly.com/badges/6cf5922b-fc51-4d0c-b55a-87637ec5cbed/public_url",
  },
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services Training and Certification",
    code: "SAA-C03",
    date: "November 2026",
    image:
      "/assets/certificates/saa-c03/aws-certified-solutions-architect-associate.png",
    href: "https://www.credly.com/badges/15ed1335-90a1-4a8f-b96d-3a334c9f56b0/public_url",
  },
];
