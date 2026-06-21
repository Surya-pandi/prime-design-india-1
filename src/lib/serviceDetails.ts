export interface ServiceDetailData {
  slug: string;
  metaTitle: string;
  heroTitle: string[]; // lines
  heroSub: string;
  breadcrumbLabel: string;
  sliderImages: [string, string];
  overviewLabel: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  overviewList: string[];
  ctaLabel: string;
  toolsLabel: string;
  toolsTitleParts: [string, string]; // [plain, gradient]
  tools: { icon: string; label: string }[];
  whySection?: {
    label: string;
    titleParts: [string, string];
    cards: { icon: string; title: string; desc: string }[];
  };
}

export const serviceDetails: Record<string, ServiceDetailData> = {
  "systems-engineering": {
    slug: "systems-engineering",
    metaTitle: "Systems Engineering & Integration | Prime Design India",
    heroTitle: ["Systems Engineering", "& Integration"],
    heroSub:
      "Our systems engineering function integrates the diverse specifications and requirements in mechanical, electrical, embedded hardware and firmware aspects and delivers the collaborative end-to-end solutions and innovative products.",
    breadcrumbLabel: "Systems Engineering",
    sliderImages: ["/images/slider/slider-1.jpg", "/images/slider/slider-2.jpg"],
    overviewLabel: "OVERVIEW",
    overviewTitle: "Systems Engineering and Integration",
    overviewParagraphs: [
      "Our systems engineering function integrates the diverse specifications and requirements in mechanical, electrical, embedded hardware and firmware aspects and delivers the collaborative end-to-end solutions and innovative products.",
      "Prime design has a long and successful track record of electromechanical systems integration and engineering of automation and control systems across a broad spectrum of industries and applications.",
      "We derive our expertise in electromechanical systems integration and design services through our industry experience and best practices in 'Concept to manufacturing oriented detailed design' with latest tools and technologies. Our systems engineering team possesses extensive knowledge and best practices in bringing together the component subsystems into one system and ensuring that the subsystems function together as one system.",
    ],
    overviewList: [
      "Systems requirements analysis",
      "Functional specifications",
      "Concept design & Systems layout",
      "Cost benefit analysis",
      "Detailed design and development",
      "Integrate electrical and mechanical systems per function requirements",
      "Engineering documentation",
      "Prototype, Testing and validation",
      "Production release",
    ],
    ctaLabel: "Discuss Your Project",
    toolsLabel: "COMPETENCIES",
    toolsTitleParts: ["Our Systems Engineering ", "Capabilities"],
    tools: [
      { icon: "⚙️", label: "Mechanical Systems" },
      { icon: "⚡", label: "Electrical Systems" },
      { icon: "💾", label: "Embedded Hardware" },
      { icon: "📟", label: "Firmware" },
      { icon: "🔗", label: "System Integration" },
      { icon: "🧪", label: "Verification & Validation" },
      { icon: "📋", label: "Requirements Mgmt." },
      { icon: "🔄", label: "Configuration Mgmt." },
      { icon: "🏭", label: "DFM / DFA / DFT" },
      { icon: "📊", label: "Design for Reliability" },
      { icon: "💡", label: "Value Engineering" },
      { icon: "🗂️", label: "Project Management" },
    ],
    whySection: {
      label: "WHY CHOOSE US",
      titleParts: ["Our Systems Engineering ", "Advantage"],
      cards: [
        {
          icon: "🏆",
          title: "Multidisciplinary Team",
          desc: "Engineers with deep expertise across mechanical, electrical, and software domains working in synergy to deliver integrated solutions.",
        },
        {
          icon: "🔬",
          title: "Domain Experience",
          desc: "Extensive track record in semiconductor, food processing, medical, and general industrial systems integration.",
        },
        {
          icon: "⚡",
          title: "Offshore Advantage",
          desc: "Leverage time zone difference to accelerate your engineering cycle through our offshore design center (ODC) model.",
        },
        {
          icon: "🛡️",
          title: "End-to-End Delivery",
          desc: "From requirements capture through final system acceptance test — complete project ownership and accountability.",
        },
      ],
    },
  },

  "product-design": {
    slug: "product-design",
    metaTitle: "Product Design & Development | Prime Design India",
    heroTitle: ["Product Design", "& Development"],
    heroSub:
      "We develop winning products which are reliable, innovative, elegant & cost effective. Our research experts, branding strategists and industrial designers work together in the development of winning products across a wide spectrum of industries.",
    breadcrumbLabel: "Product Design",
    sliderImages: ["/images/slider/slider-2.jpg", "/images/slider/slider-3.jpg"],
    overviewLabel: "OVERVIEW",
    overviewTitle: "Product Design & Development",
    overviewParagraphs: [
      "We develop winning products which are reliable, innovative, elegant & cost effective. Our research experts, branding strategists and industrial designers work together in the development of winning products across a wide spectrum of industries.",
      "Prime design is one of the premier organizations offering wide range of product design and development services. We combine our industry experience and best practices to consistently deliver innovative, manufacturable designs that bring real business value to our customers. Our team engages with customers at every step of the product engineering process to convert complex product vision into tangible designs that are really successful.",
      "We combine our industry experience and best practices to consistently deliver innovative, manufacturable and cost effective designs that bring real business value to our customers. We are adding more value to existing product lines and developing new products to meet the increasing complexities and changing market trends with our end-to-end service offerings.",
    ],
    overviewList: [
      "Define product objectives",
      "Baseline selection (trade-off studies)",
      "Establish performance & functional requirements",
      "Product ideation & design concepts",
      "System layouts & detailed design and documentation",
      "Prototype fabrication / rapid prototyping",
      "Testing and validation",
      "Pilot production",
    ],
    ctaLabel: "Start Your Product",
    toolsLabel: "TOOLS & TECHNOLOGIES",
    toolsTitleParts: ["Design ", "Capabilities"],
    tools: [
      { icon: "📐", label: "SolidWorks" },
      { icon: "🖥️", label: "CATIA" },
      { icon: "⚙️", label: "Pro/E Creo" },
      { icon: "🔧", label: "NX / Unigraphics" },
      { icon: "🎨", label: "Industrial Design" },
      { icon: "🖨️", label: "Rapid Prototyping" },
      { icon: "📊", label: "Tolerance Analysis" },
      { icon: "📁", label: "PDM / PLM" },
    ],
    whySection: {
      label: "OUR SPECIALIZATIONS",
      titleParts: ["Product Design ", "Domains"],
      cards: [
        {
          icon: "🏥",
          title: "Medical Devices",
          desc: "Class I, II & III medical device design with regulatory compliance (FDA, CE, IEC 60601).",
        },
        {
          icon: "🏭",
          title: "Industrial Equipment",
          desc: "Test & measurement, semiconductor capital equipment, and custom industrial systems.",
        },
        {
          icon: "💻",
          title: "Display Systems",
          desc: "AMLCD, EL, AMOLED, rugged display enclosures and electro-optic systems.",
        },
        {
          icon: "🚗",
          title: "Automotive",
          desc: "Automotive components, electromechanical systems, and ruggedized vehicle electronics.",
        },
      ],
    },
  },

  "intelligent-systems": {
    slug: "intelligent-systems",
    metaTitle: "Intelligent Systems & Software | Prime Design India",
    heroTitle: ["Intelligent Systems", "& Software"],
    heroSub:
      "Realizing innovation in high tech products requires the use of Intelligent systems and reliable softwares. Our Software Excellence Team (SET) has the expertise in building real-time systems and softwares for wide-ranging applications across a broad spectrum of industries.",
    breadcrumbLabel: "Intelligent Systems",
    sliderImages: ["/images/slider/slider-3.jpg", "/images/slider/slider-1.jpg"],
    overviewLabel: "OVERVIEW",
    overviewTitle: "Intelligent Systems & Software",
    overviewParagraphs: [
      "Realizing innovation in high tech products requires the use of Intelligent systems and reliable softwares. Our Software Excellence Team (SET) has the expertise in building real-time systems and softwares for wide-ranging applications across a broad spectrum of industries.",
      "We develop industry specific mobile applications, softwares and automated systems which connects and merges the digital and industrial platforms. These custom industrial mobile applications and softwares are innovative, reliable and cost effective.",
      "We leverage our technology expertise, industry-specific knowledge and experience to deliver the best class mobility solutions in the below areas for various industries through customer-centric approach.",
    ],
    overviewList: [
      "Control and tracking systems",
      "Test & Measurement systems",
      "Remote monitoring systems",
      "Resource planning systems",
      "Training management systems",
      "Service and lifecycle systems",
      "Supply chain systems",
      "Asset management systems",
      "Failure prediction systems",
    ],
    ctaLabel: "Discuss Your Software Needs",
    toolsLabel: "TECHNOLOGIES",
    toolsTitleParts: ["Software & Platform ", "Expertise"],
    tools: [
      { icon: "💾", label: "Embedded C/C++" },
      { icon: "⏱️", label: "RTOS / FreeRTOS" },
      { icon: "🔲", label: "FPGA / Verilog" },
      { icon: "🔌", label: "ARM / PIC / AVR" },
      { icon: "🌐", label: "Ethernet / USB" },
      { icon: "🔄", label: "CAN / LIN / FlexRay" },
      { icon: "🧪", label: "Unit Testing / HIL" },
      { icon: "📋", label: "IEC 62304 / DO-178C" },
    ],
    whySection: {
      label: "DOMAINS WE SERVE",
      titleParts: ["Industry ", "Domains"],
      cards: [
        {
          icon: "🏭",
          title: "Industrial Equipment",
          desc: "Automation control systems, machine interfaces, and industrial IoT connectivity solutions.",
        },
        {
          icon: "🏥",
          title: "Medical Equipment",
          desc: "Safety-critical embedded software for medical devices with IEC 62304 compliance.",
        },
        {
          icon: "🚛",
          title: "Transportation & Logistics",
          desc: "Fleet tracking, logistics management, and supply chain automation systems.",
        },
        {
          icon: "📡",
          title: "Telecommunications",
          desc: "Embedded firmware and real-time systems for telecom and network equipment.",
        },
      ],
    },
  },

  manufacturing: {
    slug: "manufacturing",
    metaTitle: "Manufacturing Systems & Tools | Prime Design India",
    heroTitle: ["Manufacturing Systems", "& Tools"],
    heroSub:
      "Our Manufacturing Excellence Team (MET) uses the best practices to transfer engineering design to a cost effective commercial manufactured product. We offer turnkey packages for prototypes, tooling, jigs & fixtures and pilot production.",
    breadcrumbLabel: "Manufacturing",
    sliderImages: ["/images/slider/slider-4.jpg", "/images/slider/slider-2.jpg"],
    overviewLabel: "OVERVIEW",
    overviewTitle: "Manufacturing Systems and Tools",
    overviewParagraphs: [
      "Our Manufacturing Excellence Team (MET) uses the best practices to transfer engineering design to a cost effective commercial manufactured product. We offer turnkey packages for prototypes, tooling, jigs & fixtures and pilot production.",
      "Prime design delivers high-value expertise in manufacturing engineering support, enabling OEMs in high tech domains to optimize the systems and processes prior to production, applying our diverse industry knowledge and best practices to reduce prototype and product build time and costs.",
      "Our manufacturing engineering experts constantly engage themselves with customers to produce high quality prototype and component manufacturing solutions which would be the best competitive one across the industries.",
    ],
    overviewList: [
      "Prototyping and testing",
      "Precision machining & tooling",
      "Castings and forgings with and without machining",
      "Manufacturing process optimization",
      "Design for manufacturability",
      "Assembly line automation",
      "Jigs and fixture design",
      "In process equipment design",
      "Tools design for plastic and sheet metal parts",
      "Cost analysis of components for manufacturing (Should Costing)",
      "Component sourcing, vendor development & management",
      "Supplier quality engineering (Deviations management)",
    ],
    ctaLabel: "Discuss Your Manufacturing Needs",
    toolsLabel: "MANUFACTURING CAPABILITIES",
    toolsTitleParts: ["Our Manufacturing ", "Expertise"],
    tools: [
      { icon: "🖨️", label: "Rapid Prototyping" },
      { icon: "🔩", label: "Tooling Design" },
      { icon: "🔧", label: "Jigs & Fixtures" },
      { icon: "🤖", label: "Assembly Automation" },
      { icon: "📊", label: "DFM Analysis" },
      { icon: "🏭", label: "Process Design" },
      { icon: "📋", label: "Work Instructions" },
      { icon: "🔍", label: "Quality Inspection" },
    ],
    whySection: {
      label: "THE PRIME ADVANTAGE",
      titleParts: ["Why Choose Our Manufacturing ", "Services"],
      cards: [
        {
          icon: "💰",
          title: "Cost Reduction",
          desc: "Our DFM expertise systematically identifies and eliminates unnecessary manufacturing cost without compromising quality.",
        },
        {
          icon: "⚡",
          title: "Faster to Market",
          desc: "Parallel prototyping and tooling activities compress your timeline from design freeze to production start.",
        },
        {
          icon: "🏆",
          title: "Best Practices",
          desc: "Proven manufacturing methodologies and quality systems ensure consistent, repeatable production results.",
        },
        {
          icon: "🌍",
          title: "Global Sourcing",
          desc: "Vendor qualification and supply chain management across global manufacturing partners for optimal cost and quality.",
        },
      ],
    },
  },

  "fea-analysis": {
    slug: "fea-analysis",
    metaTitle: "FEA Analysis & Simulation | Prime Design India",
    heroTitle: ["FEA Analysis", "& Simulation"],
    heroSub:
      "Cost effective design validation and simulation services using Finite Element Analysis — solving the most difficult engineering analysis challenges with quick turnaround.",
    breadcrumbLabel: "FEA Analysis",
    sliderImages: ["/images/slider/slider-1.jpg", "/images/slider/slider-4.jpg"],
    overviewLabel: "OVERVIEW",
    overviewTitle: "FEA Analysis and Simulation",
    overviewParagraphs: [
      "Prime Design engineering team has the unique approach and core analysis expertise in providing cost effective design validation and simulation services using Finite element analysis for wide-ranging applications and numerous complex problems.",
      "Prime Design team brings to bear more than 25 years of finite element analysis and consulting experience in solving the most difficult engineering analysis challenges. We provide low cost and highly accurate FEA consulting services with quick turnaround.",
      "We use state of the art techniques, software modeling and simulation tools to analyze each component of the design or product to determine operation or potential failure mechanisms. Our qualified and experienced FEA engineers conducts various types of analysis such as structural (fatigue, strain, stress, and deformation), thermal (radiation, conduction and convection) fluid flow (velocity, pressure and flow) and coupled field analysis.",
    ],
    overviewList: [
      "Static stress analysis",
      "Dynamic analysis",
      "Fatigue analysis",
      "Thermal analysis",
      "Design optimization",
      "Manufacturing process simulations",
      "Computational fluid dynamics",
      "Mold flow analysis",
    ],
    ctaLabel: "Request FEA Analysis",
    toolsLabel: "FEA TOOLS",
    toolsTitleParts: ["Analysis Software & ", "Standards"],
    tools: [
      { icon: "🔬", label: "ANSYS Mechanical" },
      { icon: "🧮", label: "MSC Nastran" },
      { icon: "💻", label: "ABAQUS" },
      { icon: "⚙️", label: "SolidWorks Simulation" },
      { icon: "🌡️", label: "Thermal Analysis" },
      { icon: "📳", label: "Vibration Analysis" },
      { icon: "💥", label: "Impact & Drop Test" },
      { icon: "📊", label: "Mold Flow Analysis" },
    ],
    whySection: {
      label: "FEA BENEFITS",
      titleParts: ["Benefits of our ", "FEA Services"],
      cards: [
        {
          icon: "💡",
          title: "Understand Performance",
          desc: "Helps to understand mechanical and thermal performance of the product in detail before building a single part.",
        },
        {
          icon: "🔍",
          title: "Identify Failure Spots",
          desc: "Helps to identify possible failure spots and failure modes early in the design cycle.",
        },
        {
          icon: "💰",
          title: "Reduce Prototype Cost",
          desc: "Enables virtual testing in a fraction of time and cost compared to laboratory testing, eliminating the need for expensive prototypes.",
        },
        {
          icon: "⚡",
          title: "Product Optimization",
          desc: "Enables product and process optimisation by quickly adjusting the design and simulating its performance.",
        },
      ],
    },
  },

  "sustaining-engineering": {
    slug: "sustaining-engineering",
    metaTitle: "Sustaining Engineering | Prime Design India",
    heroTitle: ["Sustaining", "Engineering"],
    heroSub:
      "Our PLM team offers a comprehensive portfolio of sustaining engineering services tailored for every stage of a product life cycle. Our proven methodologies yielding substantial results for OEMs in cost optimization and process efficiency.",
    breadcrumbLabel: "Sustaining Engineering",
    sliderImages: ["/images/slider/slider-2.jpg", "/images/slider/slider-3.jpg"],
    overviewLabel: "OVERVIEW",
    overviewTitle: "Sustaining Engineering",
    overviewParagraphs: [
      "Our PLM team offers a comprehensive portfolio of sustaining engineering services tailored for every stage of a product life cycle. Our proven methodologies yielding substantial results for OEMs within a short span of time in cost optimization and increase in process efficiency.",
      "Prime design offers sustaining engineering solutions to OEMs through offshore design centers (ODC). Our services enable our customers to reduce the lead time in implementation of engineering changes, and to develop new products efficiently and effectively. Our offerings streamline the flow of change decisions across different suppliers and departments such as sales, marketing, engineering, procurement, QA, and manufacturing.",
    ],
    overviewList: [
      "Generation of 3D CAD models and assemblies per conceptual models",
      "DFM, DFA & tolerance stack-up analysis",
      "Generation of manufacturing 2D drawings with GD&T",
      "Assembly drawings & bill of materials",
      "Engineering change management (ECR/ECO/FCO)",
      "Engineering document control & process control",
      "Technical manuals & Installation procedures",
      "Production release & Data migration",
      "Animations in CAD assemblies and e-procedures",
    ],
    ctaLabel: "Discuss Your PLM Needs",
    toolsLabel: "PLM CAPABILITIES",
    toolsTitleParts: ["Sustaining Engineering ", "Services"],
    tools: [
      { icon: "🔄", label: "Change Management" },
      { icon: "💰", label: "Cost Reduction" },
      { icon: "🔌", label: "Obsolescence Mgmt." },
      { icon: "✅", label: "Compliance Updates" },
      { icon: "📊", label: "Reliability Analysis" },
      { icon: "🏭", label: "Process Improvement" },
      { icon: "📁", label: "Documentation" },
      { icon: "🔚", label: "EOL Planning" },
    ],
    whySection: {
      label: "LIFECYCLE VALUE",
      titleParts: ["Benefits of our ", "Sustaining Services"],
      cards: [
        {
          icon: "💰",
          title: "Engineering Cost Reductions",
          desc: "Systematic cost reduction through value engineering and offshore leverage, reducing overall product sustaining cost.",
        },
        {
          icon: "📊",
          title: "Efficient Product Data Management",
          desc: "Streamlined PDM and PLM workflows that keep your product data accurate, accessible, and up-to-date across teams.",
        },
        {
          icon: "⚡",
          title: "Leverages Time Zone",
          desc: "Leverage our India ODC for cost-effective sustaining engineering, eliminating lead time through overnight engineering cycles.",
        },
        {
          icon: "🏆",
          title: "Improved Product Quality",
          desc: "Proven methodologies for quality improvement and lifecycle extension, keeping products competitive in the market.",
        },
      ],
    },
  },
};
