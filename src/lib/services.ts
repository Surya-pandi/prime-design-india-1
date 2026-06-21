export interface ServiceSummary {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  tags: string[];
}

export const services: ServiceSummary[] = [
  {
    slug: "systems-engineering",
    number: "01",
    title: "Systems Engineering & Integration",
    shortTitle: "Systems Engineering",
    description:
      "Our systems engineering function integrates the diverse specifications in mechanical, electrical, embedded hardware and firmware aspects and delivers the collaborative end-to-end solutions and innovative products.",
    tags: ["Mechanical", "Electrical", "Firmware"],
  },
  {
    slug: "product-design",
    number: "02",
    title: "Product Design & Development",
    shortTitle: "Product Design",
    description:
      "We develop winning products which are reliable, innovative, elegant & cost effective. Our research experts, branding strategists and industrial designers work together in the development of winning products across a wide spectrum of industries.",
    tags: ["CAD/CAE", "Industrial Design", "Prototyping"],
  },
  {
    slug: "intelligent-systems",
    number: "03",
    title: "Intelligent Systems & Software",
    shortTitle: "Intelligent Systems",
    description:
      "Our Software Excellence Team has the expertise in building real-time systems and softwares for wide-ranging applications across a broad spectrum of industries including industrial, medical and automotive.",
    tags: ["Embedded Systems", "Firmware", "Real-time"],
  },
  {
    slug: "manufacturing",
    number: "04",
    title: "Manufacturing Systems & Tools",
    shortTitle: "Manufacturing",
    description:
      "Our Manufacturing Excellence Team uses the best practices to transfer engineering design to a cost effective commercial manufactured product. We offer turnkey packages for prototypes, tooling, jigs & fixtures and pilot production.",
    tags: ["Prototyping", "Tooling", "Production"],
  },
  {
    slug: "fea-analysis",
    number: "05",
    title: "FEA Analysis & Simulation",
    shortTitle: "FEA Analysis",
    description:
      "Prime Design engineering team has a unique approach and core analysis expertise in providing cost effective design validation and simulation services using Finite Element Analysis for complex problems.",
    tags: ["Ansys", "Nastran", "Simulation"],
  },
  {
    slug: "sustaining-engineering",
    number: "06",
    title: "Sustaining Engineering",
    shortTitle: "Sustaining Engineering",
    description:
      "Our PLM team offers a comprehensive portfolio of sustaining engineering services tailored for every stage of a product life cycle. Proven methodologies yielding substantial results for OEMs in cost optimization and process efficiency.",
    tags: ["PLM", "Cost Optimization", "Lifecycle"],
  },
];
