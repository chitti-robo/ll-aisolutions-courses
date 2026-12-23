export interface Course {
  slug: string
  tag: string
  title: string
  desc: string
  detail: string
  image: string
  brochureUrl: string
}

// Only courses that have a brochure PDF in /public/Brochure
export const COURSES: Course[] = [
  {
    slug: 'quantum-computing-training-in-hyderabad',
    tag: 'Emerging Tech',
    title: 'Quantum Computing',
    desc: 'An introduction to qubits, quantum gates, and quantum algorithms.',
    detail:
      'This course demystifies quantum computing for developers and curious minds alike. Starting from the limitations of classical computing, you\'ll build up to qubits, superposition, entanglement, and quantum gates, translating each abstract idea into intuition through visual demonstrations and guided exercises. You\'ll write and run simple quantum circuits using real toolkits, explore foundational algorithms like Grover\'s and Shor\'s at a conceptual level, and see how quantum approaches differ from — and complement — classical computation. No advanced physics or linear algebra background is assumed; everything is built up from first principles at a pace suited to working professionals.',
    image: 'https://res.cloudinary.com/dsg6jkvon/image/upload/v1791456494/Quantum_Computing_emqj0b.jpg',
    brochureUrl: '/Brochure/QuantumComputing.pdf',
  },
  {
    slug: 'forward-deployed-engineer-training-in-hyderabad',
    tag: 'Career Track',
    title: 'Forward Deployed Engineer',
    desc: 'Train for the hybrid engineering + client-facing FDE role.',
    detail:
      'Forward Deployed Engineering blends hands-on software delivery with direct client engagement, mirroring how modern solutions teams operate inside fast-moving companies. You\'ll learn how to rapidly prototype solutions under ambiguous requirements, integrate with unfamiliar client systems and APIs, and translate technical trade-offs into language non-technical stakeholders can act on. The program works through realistic client scenarios — discovery calls, scoping, iterative delivery, and live troubleshooting — so you leave able to own a problem end-to-end, from first conversation to shipped solution, not just write code in isolation.',
    image: 'https://res.cloudinary.com/dsg6jkvon/image/upload/v1791457072/forward-deployed-engineer_qdx9lm.jpg',
    brochureUrl: '/Brochure/ForwardDeployedEngineer.pdf',
  },
  {
    slug: 'gen-ai-agentic-ai-training-in-hyderabad',
    tag: 'AI',
    title: 'Gen AI & Agentic AI',
    desc: 'Build with LLMs, prompt engineering, and autonomous agent systems.',
    detail:
      'Go from foundational large language model concepts to building agentic systems that plan, use tools, and act autonomously with minimal supervision. The curriculum covers prompt engineering and evaluation, retrieval-augmented generation for grounding models in real data, and the design patterns behind orchestrating multi-step agent workflows across tools and APIs. You\'ll build progressively more capable projects — from a single well-tuned prompt to a working multi-agent system — while learning how to reason about reliability, cost, and safety trade-offs that come up when putting generative AI into production.',
    image: 'https://res.cloudinary.com/dsg6jkvon/image/upload/v1791881133/genai_Agentic_ai_xogcpx.png',
    brochureUrl: '/Brochure/GenAIAgenticAI.pdf',
  },
  {
    slug: 'ai-and-ml-training-in-hyderabad',
    tag: 'AI',
    title: 'AI and ML',
    desc: 'Core machine learning concepts, models, and practical implementation.',
    detail:
      'A comprehensive grounding in AI and machine learning, covering supervised and unsupervised learning, model evaluation and tuning, and the fundamentals of neural networks. You\'ll work through the full modeling lifecycle — cleaning and preparing data, choosing and training the right algorithm, measuring performance honestly, and iterating — using industry-standard Python libraries throughout. Projects are designed to mirror real industry problems in areas like classification, regression, and clustering, so you graduate with practical, defensible experience rather than just theory, and a clear sense of how ML fits into a larger product or business.',
    image: 'https://res.cloudinary.com/dsg6jkvon/image/upload/v1791455918/ai-and-ml_w4urss.jpg',
    brochureUrl: '/Brochure/AIML.pdf',
  },
    {
    slug: 'data-engineering-training-in-hyderabad',
    tag: 'Data',
    title: 'Data Engineering',
    desc: 'Build the pipelines and platforms that power data-driven teams.',
    detail:
      'Learn how to design, build, and maintain the data infrastructure that analytics and AI depend on. You\'ll work with databases and SQL, write Python-based ETL and ELT pipelines, and model data for reliable reporting. The program covers batch and streaming workflows, data warehousing, orchestration, and how to monitor pipelines so they stay accurate and on time. Hands-on projects mirror real production setups, so you finish able to take raw data from multiple sources and deliver clean, trustworthy datasets that analysts and data scientists can use with confidence.',
    image: 'https://res.cloudinary.com/dsg6jkvon/image/upload/v1791457168/data-engineering_j2whwe.jpg',
    brochureUrl: '/Brochure/DataEngineering.pdf',
  },
  {
    slug: 'data-science-training-in-hyderabad',
    tag: 'Data',
    title: 'Data Science with Gen AI',
    desc: 'Statistics, data wrangling, modeling, and Generative AI for real-world data problems.',
    detail:
      'Learn the full data science workflow from raw data to actionable insight: cleaning and reshaping messy datasets, exploratory data analysis, statistical inference, hypothesis testing, and building predictive models. You\'ll use the same tools working data scientists rely on daily — Python, pandas, and visualization libraries — while learning to think critically about what a dataset can and can\'t tell you. Case studies drawn from business, finance, and operations give you practice framing ambiguous questions as solvable data problems, so you finish able to take a raw dataset and turn it into a decision-ready analysis.',
    image: 'https://res.cloudinary.com/dsg6jkvon/image/upload/v1795841660/ds_ul3g20.jpg',
    brochureUrl: '/Brochure/DataScience.pdf',
  },
  {
    slug: 'data-analytics-training-in-hyderabad',
    tag: 'Data',
    title: 'Data Analytics',
    desc: 'Turn raw data into dashboards and decisions.',
    detail:
      'Focused squarely on the analytics side of data work — querying, visualization, and storytelling with data — this program takes you from raw spreadsheets and databases to dashboards stakeholders actually use. You\'ll practice writing SQL queries against real datasets, designing clear and honest visualizations, and structuring analysis so the "so what" is obvious to a non-technical audience. By the end, you\'ll be comfortable owning a reporting workflow end-to-end: pulling data, cleaning it, analyzing it, and presenting findings in a way that drives a decision rather than just describing numbers.',
    image: 'https://res.cloudinary.com/dsg6jkvon/image/upload/v1791890293/cc55e73817304e8ba22990dd4cd53704_ozu89e.jpg',
    brochureUrl: '/Brochure/DataAnalytics.pdf',
  },
  {
    slug: 'full-stack-web-development-training-in-hyderabad',
    tag: 'Development',
    title: 'Full Stack Web Development',
    desc: 'Frontend, backend, and everything in between.',
    detail:
      'A complete path through modern web development covering frontend frameworks, backend APIs, database design, and deployment. You\'ll build real, functioning applications at every stage — starting with responsive interfaces, layering in server-side logic and authentication, connecting to a database, and finally deploying to the cloud — so you understand how every layer of a web application fits together, not just one piece of the stack. The program culminates in a portfolio-ready full-stack project you can showcase to employers, built using the same tools and workflows used in production teams today.',
    image: 'https://res.cloudinary.com/dsg6jkvon/image/upload/v1791457984/full-stack-web-development_ezkugw.jpg',
    brochureUrl: '/Brochure/FullStackWebDevelopment.pdf',
  },
  {
    slug: 'ai-in-health-care-training-in-hyderabad',
    tag: 'Healthcare AI',
    title: 'AI in Health Care Industry',
    desc: 'Applying AI to clinical and healthcare operational challenges.',
    detail:
      'Explores how AI is applied across healthcare — diagnostics support, operational efficiency, and patient data analysis — with close attention to the regulatory and ethical considerations unique to the industry. You\'ll examine real use cases spanning clinical decision support, hospital operations, and administrative automation, while learning how concepts like data privacy, bias, and explainability apply specifically to healthcare settings. The program is built for professionals who want to understand where AI genuinely helps in clinical and operational workflows, and where caution and human oversight remain essential.',
    image: 'https://res.cloudinary.com/dsg6jkvon/image/upload/v1791457236/ai-in-health-care-industry_oirlel.jpg',
    brochureUrl: '/Brochure/AIInHealthCare.pdf',
  },
]

export const ENROLL_OPTIONS: string[] = [
  'Forward Deployed Engineering',
  'Data Science with Gen AI',
  'Data Analytics',
]