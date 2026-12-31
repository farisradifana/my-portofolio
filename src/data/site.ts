// All site copy. Facts come from the CV (public/assets/cv/CV_Faris_Radifan.pdf);
// nothing here should state anything the CV or the owner has not.
import type { GroupId } from '../lib/gallery-match';

export const site = {
  url: 'https://farisradifana.my.id',
  name: 'Faris Radifan Ahmad',
  monogram: 'FR',
  tagline: 'Data Analyst · Business Intelligence · Automation',
  title: 'Faris Radifan Ahmad | Data Analyst, Business Intelligence, Automation',
  description:
    'Data analyst with three years in commercial planning at Indosat. SQL, Power BI and Python for sales, distribution and budget reporting.',
  location: 'Yogyakarta, Indonesia',
  email: 'radifan.ahmad96@gmail.com',
  cv: '/assets/cv/CV_Faris_Radifan.pdf',
  /** Flip to true to show Dashboard in the public navbar. */
  showDashboardInNav: false,
};

export const nav = [
  { href: '/#home', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#expertise', label: 'Expertise' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#skills', label: 'Skills' },
  ...(site.showDashboardInNav ? [{ href: '/dashboard/', label: 'Dashboard' }] : []),
  { href: '/#contact', label: 'Contact' },
];

export const hero = {
  paragraphs: [
    'I turn commercial performance into data-driven business strategies with dashboards and reports that managers use to decide.',
    'Three years in commercial planning, working in SQL, Power BI and Python, after five years measuring mobile networks in the field.',
  ],
};

export const about = {
  summary: [
    'I am a Telecommunications Engineering graduate from Telkom University with experience in data analysis, business planning, commercial performance monitoring and distribution operations.',
    'My work sits between the data and the people who act on it: sales KPIs, revenue, budget use and partner performance, reported in a form that is quick to read and hard to misread.',
  ],
  values: [
    {
      icon: 'chart-line',
      title: 'Decision-Oriented',
      text: 'KPI, revenue and target reports built around the question a manager needs answered.',
    },
    {
      icon: 'workflow',
      title: 'Automate the routine',
      text: 'Recurring reports moved to PostgreSQL, Power Query, Python and KNIME so they run without manual work.',
    },
    {
      icon: 'map-pinned',
      title: 'Field Analysis and Observation',
      text: 'Observing market conditions first-hand to validate data, identify potential and understand operational challenges.',
    },
  ],
};

export const expertise = [
  {
    icon: 'chart-column',
    title: 'Data Analysis & Visualization',
    text: 'Sales, revenue and distribution analysis that finds underperforming areas and says what to change.',
  },
  {
    icon: 'layout-dashboard',
    title: 'Business Intelligence',
    text: 'Dashboards in Power BI and Tableau for target achievement, productivity, strategy and area performance.',
  },
  {
    icon: 'database',
    title: 'SQL & Data Engineering',
    text: 'PostgreSQL, BigQuery and Impala queries, with data cleaning and validation before anything is reported.',
  },
  {
    icon: 'repeat',
    title: 'Reporting Automation',
    text: 'Daily, weekly and monthly reports automated with Python (Pandas), KNIME, Power Query and n8n.',
  },
  {
    icon: 'target',
    title: 'Business Planning & KPI Monitoring',
    text: 'Business case evaluation, site planning records and budget monitoring for commercial planning.',
  },
  {
    icon: 'bot',
    title: 'AI-Powered Workflow',
    text: 'AI features and usage analytics built into projects, portfolios and work-support tools.',
  },
];

export const stats = [
  { value: 100, suffix: '+', label: 'Distribution partners managed' },
  { value: 89, suffix: '', label: 'Rural districts covered' },
  { value: 1500, suffix: '', label: 'Site-planning records monitored' },
  { value: 2, prefix: 'IDR ', suffix: 'B', label: 'Annual budget monitored' },
  { value: 10, suffix: '', label: 'Business cases evaluated' },
];

export interface Role {
  title: string;
  period: string;
  points: string[];
  highlight?: string;
  gallery?: Exclude<GroupId, 'other'>;
}

export interface Employer {
  company: string;
  roles: Role[];
}

export const experience: Employer[] = [
  {
    company: 'PT Indosat Tbk',
    roles: [
      {
        title: 'Staff Cluster Sales Executive',
        period: 'Feb 2026 – Jun 2026',
        gallery: 'sales',
        points: [
          'Managed sales and distribution performance for 3 Indonesia products within the assigned cluster.',
          'Monitored outlet productivity, sales achievement, stock availability and product distribution.',
          'Coordinated with distributors, sales teams and outlets to reach targets and market coverage.',
          'Executed and monitored sales programs, promotions and trade activities to improve product penetration and revenue.',
          'Analyzed cluster performance and found opportunities to improve sales productivity and distribution effectiveness.',
        ],
      },
      {
        title: 'Staff Rural Distribution IM3',
        period: 'Dec 2024 – Jan 2026',
        gallery: 'rural',
        points: [
          'Managed 100+ IM3 distribution partners across 89 rural districts in Central Java, monitoring product distribution, stock availability, electronic transactions and operational performance.',
          'Monitored sales targets and KPIs throughout 2025 to evaluate partner productivity, and analyzed sales and distribution performance to find underperforming areas and recommend improvements.',
          'Conducted field visits to evaluate market conditions, sales activity and product availability, and worked with sales and distribution teams to resolve transaction and inventory issues.',
        ],
      },
      {
        title: 'Staff Trade Marketing 3ID',
        period: 'May 2024 – Dec 2024',
        gallery: 'trade',
        points: [
          'Developed and managed trade programs end to end, from concept and proposal through to execution.',
          'Managed performance monitoring and payment processing, analyzing outlet productivity, revenue contribution, budgets and cost-to-revenue ratios with analytics and automation tools.',
          'Managed program budgets, costs and cost-to-revenue ratios to keep spending efficient.',
          'Prepared performance analysis and recommendations to improve sales and distribution.',
          'Used PostgreSQL, Power BI, Power Query, Python and KNIME for data processing, monitoring, reporting and automation.',
        ],
      },
      {
        title: 'Staff Prepaid Operations & Budget Management 3ID',
        period: 'Jan 2024 – May 2024',
        gallery: 'prepaid',
        points: [
          'Monitored regional operational budgets totaling IDR 2 billion a year and analyzed budget utilization, sales performance and KPI achievement.',
          'Supported purchase order, sales order and product delivery processes for 15 partners with the sales, finance and distribution teams.',
        ],
      },
      {
        title: 'Business Planning & Performance 3ID',
        period: 'Feb 2023 – Apr 2024',
        gallery: 'busplan',
        highlight: 'Champion 3ID Business Planning Team, Champions League Indosat Ooredoo Hutchison 2023',
        points: [
          'Evaluated 10 business cases and monitored 1,500 site-planning records to support business development, distribution expansion and commercial planning.',
          'Analyzed sales KPIs, revenue, target achievement, distribution performance and budget utilization to support management decisions.',
          'Developed dashboards and automated reports using PostgreSQL, Power BI, Power Query, Python and KNIME.',
        ],
      },
    ],
  },
  {
    company: 'PT Prima Sentral Distribusi',
    roles: [
      {
        title: 'MIS Coordinator',
        period: '2021 – 2022',
        gallery: 'mis',
        points: [
          'Monitored daily, weekly and monthly sales, distribution and operational performance.',
          'Collected, cleaned, processed and validated data for MIS reports and KPI monitoring.',
          'Analyzed sales performance to provide insights for business decisions.',
          'Developed reports and dashboards in Microsoft Excel and Power Query, and automated data processing with Python (Pandas).',
        ],
      },
    ],
  },
  {
    company: 'NexWave Technologies',
    roles: [
      {
        title: 'Drive Test Engineer',
        period: '2017 – 2022',
        points: [
          'Conducted drive tests for MOCN trials and activation using TEMS Investigation and Nemo.',
          'Performed Site Signaling Verification and monitored network KPIs: coverage, signal quality, throughput and mobility.',
          'Identified network issues and prepared drive-test reports to support RF network optimization.',
        ],
      },
    ],
  },
  {
    company: 'PT Telkom Indonesia Tbk',
    roles: [
      {
        title: 'FTTH Intern',
        period: 'Aug 2015 – Sep 2015',
        points: [
          'Assisted with fiber-optic network installation, infrastructure inspection and basic FTTH maintenance.',
          'Supported network quality monitoring and learned connectivity troubleshooting and fault handling.',
          'The internship took place at PT Telkom Indonesia in Malang, East Java.',
        ],
      },
    ],
  },
];

export const galleryTitles: Record<GroupId, string> = {
  sales: 'Staff Cluster Sales Executive',
  rural: 'Staff Rural Distribution IM3',
  prepaid: 'Staff Prepaid Operations & Budget Management 3ID',
  trade: 'Staff Trade Marketing 3ID',
  busplan: 'Business Planning & Performance 3ID',
  mis: 'MIS Coordinator',
  other: 'Other Work',
};

/** Alt text keyed by normalized filename (see normalizeName). */
export const galleryAlt: Record<string, string> = {
  'sales 1': 'Over a hundred sales staff in black polo shirts, some holding award plaques, at the Execute to Elevate event in a hotel ballroom',
  'sales 2': 'Sales team in yellow and pink 5G jerseys sharing a meal at a long table in a mall food court',
  'sales 3': 'Sales team in 5G jerseys with costumed characters in front of an IM3, 3 and Indosat 5G Jogja booth',
  'sales 4': 'Nine people at night in a roadside outlet under a tin roof, with 3 Indonesia data-package banners behind them',
  'region team': 'Central Java regional team of sixteen in matching white jerseys on an office rooftop',
  'rural region': 'Seven people at a field coordination meeting in a café, laptops open on small tables',
  'porto prepaid region 1':
    'Power BI dashboard, Central Java overview and performance 2024: revenue, tertiary and secondary sales cards, achievement table by branch and a sub-district cluster map',
  'circle 1': 'Regional team posing in front of the stage screen at the Indosat Reset to Rise 2025 event',
  'circle 2': 'Regional team cheering with arms raised at the Indosat Reset to Rise 2025 event',
  'circle 3': 'About thirty colleagues on an indoor badminton court after an office tournament',
  'circle 4': 'Team gathering at night in front of a domed colonial church in an old town square',
  'trade 1': 'KRO Trip IM3 participants holding a "Goes to Lombok" banner at the Mandalika circuit, December 2024',
  'trade 2': 'KRO Trip IM3 participants with arms raised on a Lombok beach, boats behind them',
  'trade 3': 'Outlet KRO West Java group with a "Goes to Lombok" banner under trees in North Lombok',
  'trade 4': 'KRO Trip group wearing woven scarves at the Lombok airport entrance',
  'porto trade 1':
    'Power BI dashboard for the Mega Cuan voucher program: outlet counts, growth and revenue by region with region, area and branch filters',
  'busplan champions 2023':
    'Large group of Indosat Ooredoo Hutchison staff in dark shirts raising their fists in front of a Champions 2023 backdrop',
  'busplan 1': 'Collage of three photos of the business planning team in white shirts in the 3ID office',
  'porto busplan 2':
    'Power BI area overview dashboard for Purwokerto: site map, sub-district map, NCP progress at 96.59% and market share table',
  'mis 1': 'Large group at the HIRO Wild Wolf Central Java District outbound event, hills in the background',
  'mis 2': 'Distribution team in black shirts posing indoors at a team event',
  'mis 3': 'Eleven colleagues with raised fists in front of an Indosat Ooredoo Hutchison backdrop',
};

export interface Project {
  title: string;
  kind: string;
  text: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
  /** Present on the detailed projects only. */
  goal?: string;
  infrastructure?: string[];
  flow?: string[];
  note?: string;
  /** Scheduled jobs and other unattended work. */
  automation?: string[];
  /** Images with a group are shown under that group in the carousel. */
  gallery?: ProjectGalleryData;
  /** Case-study sections (dashboard-project-standard), shown in a grid. */
  caseStudy?: CaseSection[];
  /** Sub-projects under one main title, each with its own copy and gallery. */
  subprojects?: { label: string; kind: string; text: string; sections: CaseSection[]; gallery: ProjectGalleryData }[];
}

export interface ProjectGalleryData {
  dir: string;
  images: { file: string; alt: string; group?: string }[];
}

export interface CaseSection {
  heading: string;
  items: string[];
  /** Span the full row of the grid. */
  wide?: boolean;
}

export const projects: Project[] = [
  {
    title: 'TikTok Operation',
    kind: 'AI governance and operational risk platform · marketplace simulation · 2026',
    text: 'A social-commerce marketplace simulation that finds risky sellers, lets AI agents investigate them and keeps every enforcement decision with a human reviewer, from 13 raw file formats to a nine-page operations dashboard.',
    caseStudy: [
      {
        heading: 'Problem',
        items: [
          'Trust-and-safety teams face growing violation volume (counterfeits, misleading descriptions, fraud), data spread across many systems and file formats, slow investigations and inconsistent enforcement.',
          'In the simulation, violations grew 37.7% in 90 days while investigation SLA fell to 74.4% and 23.5% of appealed actions were overturned.',
        ],
      },
      {
        heading: 'Users and questions',
        items: [
          'Operations leads: is the marketplace healthy, and which alerts need action today?',
          'Risk analysts: which sellers are riskiest, and why?',
          'Investigation and compliance teams: where are the bottlenecks, SLA breaches and repeat offenders?',
          'Reviewers: which AI recommendations wait for a human decision?',
        ],
      },
      {
        heading: 'Why this dashboard model',
        items: [
          'An operational monitor with an executive overview on top, not a single scorecard: the users act on alerts and queues within the day, so every page links an alert to the list behind it.',
          'Shared filters for period, seller, category, violation type, risk, status and team keep all nine pages on one definition of each number.',
        ],
      },
      {
        heading: 'Decisions it drives',
        wide: true,
        items: [
          'P1 sellers and risk ranking: send the seller to review first (risk team).',
          'Investigation SLA, case aging and bottlenecks: re-balance the queue by team and severity (investigation leads).',
          'Violation growth by type and category: tighten listing review for that category (product compliance).',
          'Appeal reversal rate: check enforcement quality before more actions are overturned (policy team).',
          'Pending AI recommendations: approve, reject or modify; nothing is executed automatically (human reviewers).',
        ],
      },
      {
        heading: 'Architecture',
        wide: true,
        items: [
          '100 raw files in 13 formats (CSV, XLSX, XLS, JSON, JSONL, XML, HTML, SQL dump, PDF, DOCX, TXT, EML) go through a Python ETL that detects the real format, standardises, de-duplicates, validates with pandera and reconciles keys. Rejected rows are kept with the reason.',
          'Supabase PostgreSQL holds 18 tables in a governance schema with row-level security on every table, a read-only role for the dashboard and a separate role for the agents.',
          'Risk scoring combines transparent rules with an Isolation Forest and a Random Forest, and ranks sellers into review priorities P1 to P4.',
          'Five n8n AI agents (risk, policy, investigation, root cause, reporting) reach the data only through a FastAPI Governance API with fixed, parameterised queries. Every run is audited, and any enforcement recommendation opens a human review.',
          'A Streamlit and Plotly dashboard reads through the read-only role.',
        ],
      },
      {
        heading: 'Model results',
        items: [
          'Random Forest on a held-out test split of 2,000 sellers: precision 0.960, recall 0.868, ROC-AUC 0.988.',
          'Rule score baseline: precision 0.990 but recall 0.538. Isolation Forest (top 5%): recall 0.304.',
          'Features exclude fields derived from the hidden label, and the SQL features are tested equal to the Python features.',
        ],
      },
      {
        heading: 'Data architecture page',
        items: [
          'Six layers shown with the project\'s own objects: ontology, taxonomy, knowledge graph, semantic model (metric catalogue), semantic layer (metric by dimension with the generated SQL) and metadata (profiling, lineage and data-quality flags).',
        ],
      },
      {
        heading: 'Limitations',
        items: [
          'Synthetic data: the patterns were designed into the generator, so model scores overstate what real data would give.',
          'Hosted on Cloudflare Containers without per-user login, so Ask the agents is limited per visitor and per day. Automation metrics are defined but not measured yet, because little live agent traffic has been logged.',
        ],
      },
    ],
    note: 'Fictional simulation: about 390,000 synthetic records (10,000 sellers, 50,000 products, 200,000 transactions). All policies, teams, thresholds and SLAs are fictional. The project does not represent TikTok\'s internal architecture, policies, data or systems.',
    tags: ['Python', 'PostgreSQL', 'Supabase', 'Machine learning', 'n8n', 'FastAPI', 'Streamlit'],
    href: 'https://tiktok-operation.farisradifana.my.id',
    linkLabel: 'Open the live dashboard',
    gallery: {
      dir: 'tiktok-operation',
      images: [
        { file: '01_executive_overview.png', alt: 'Executive overview: KPI tiles for sellers, products, transactions and violations, operational alerts with links, governance performance by week, and violation, risk, investigation and country breakdowns' },
        { file: '02_seller_risk.png', alt: 'Seller risk page: high-risk and P1 seller counts, ML precision and recall on the test split, a risk ranking table, risk score distribution, category by country heatmap and ML confusion matrix' },
        { file: '03_product_compliance.png', alt: 'Product compliance page: listings, high-risk share, violations per thousand listings, violation categories, listing compliance trend, policy by category matrix and appeal trends' },
        { file: '04_investigations.png', alt: 'Investigations page: totals, average time, backlog, SLA achievement, processing trend, case aging, bottleneck analysis by severity, investigator performance and the oldest open cases' },
        { file: '05_operational_efficiency.png', alt: 'Operational efficiency page: processing time, SLA, error rate, manual workload, processing time distribution, process bottlenecks, team performance, backlog and root causes of errors' },
        { file: '06_ai_automation.png', alt: 'AI automation page: automation rate, AI classification precision, false positive rate, automated against manual time per process, detection source comparison, model evaluation and automation opportunity' },
        { file: '07_human_review.png', alt: 'Human review page: one AI recommendation waiting for a reviewer decision, with priority, seller, recommended action, AI confidence and the recent agent runs' },
        { file: '08_data_architecture_ontology.png', alt: 'Data architecture, ontology tab: entities and relationships from seller to appeal, and logical rules with their exception counts' },
        { file: '09_data_architecture_taxonomy.png', alt: 'Data architecture, taxonomy tab: violation type and severity sunburst, product category by policy risk, the enforcement severity ladder and review priority rules' },
        { file: '10_data_architecture_knowledge_graph.png', alt: 'Data architecture, knowledge graph tab: one fictional seller linked to its products, violations, investigations, enforcement actions and an appeal, with the triples below' },
        { file: '11_data_architecture_semantic_model.png', alt: 'Data architecture, semantic model tab: the metric catalogue with each metric, its page, plain-language definition, formula and unit' },
        { file: '12_data_architecture_semantic_layer.png', alt: 'Data architecture, semantic layer tab: data set, metric and dimension pickers drawing violations by month, with the generated SQL' },
        { file: '13_data_architecture_metadata.png', alt: 'Data architecture, metadata tab: tables and row counts, column profiling, lineage from 13 source file formats through the ETL batch into the database tables, data quality flags and load history' },
        { file: '14_ask_the_agents.png', alt: 'Ask the agents page: an AI agent explains why a fictional seller is high risk with evidence and confidence, and quotes the fictional counterfeit policy' },
      ],
    },
  },
  {
    title: 'Astra Data',
    kind: 'BI case study · Power BI and Tableau · 2026',
    text: 'One synthetic enterprise dataset for a multi-branch automotive group, monitored twice: an eight-page Power BI report and two Tableau workbooks, a standard schema and a star schema. Every page answers one question: how is this part of the business doing, and what needs attention now?',
    caseStudy: [
      {
        heading: 'Problem',
        items: [
          'Sales, after-sales service, procurement, inventory, attendance and expense data sit in one PostgreSQL database, but nobody can see in one place how each area is doing.',
          'Exceptions (overdue purchase orders, stock below reorder point, rows that failed validation) are only found by querying tables by hand.',
        ],
      },
      {
        heading: 'Users and questions',
        items: [
          'Leadership: is each area on track this year, and by branch?',
          'Operations: which POs are overdue, which SKUs need reordering, which service orders are still open?',
          'Analysts: why did a number move? Breakdowns by branch, category, department and payment method.',
          'Data team: which rows are in quarantine, why, and for how long?',
        ],
      },
      {
        heading: 'Why this dashboard model',
        items: [
          'An executive landing page plus operational monitors, not one analytical explorer. The users act on exceptions more than they explore, so every area page runs KPI strip, trend, breakdown, then an action list.',
          'One page per business area keeps each page to one audience and one cadence, instead of mixing a scorecard and exception lists on one screen.',
        ],
      },
      {
        heading: 'Decisions it drives',
        wide: true,
        items: [
          'Overdue open POs and overdue cost: chase the supplier or re-plan the order (procurement).',
          'Items below reorder point by warehouse and category: raise a replenishment order (inventory).',
          'Open service orders and completion rate: clear the backlog by branch (after-sales).',
          'Late and absence rate by branch and department: follow up attendance (HR).',
          'Pending OpEx and approval share: clear pending claims (finance).',
          'Open quarantine rows by rule and age: fix the source data before it reaches the reports (data team).',
        ],
      },
      {
        heading: 'Architecture',
        items: [
          'Python and pandas ETL loads the source files, validates every row against rules and sends failures to a quarantine table instead of dropping them.',
          'Supabase PostgreSQL holds the clean tables in a dataset schema, plus read-only reporting views at a fixed grain.',
          'Tableau reads only those views through a read-only role. Power BI reads the tables in DirectQuery and imports the small Date and Branch dimensions.',
          'Transformation stays in SQL and Python, upstream of the BI tools, so both tools show the same numbers.',
        ],
      },
      {
        heading: 'Metric definitions',
        items: [
          'Net revenue counts COMPLETED transactions only. Cancellation rate counts every status, so it has its own denominator.',
          'Gross margin excludes the UNKNOWN product category. Committed PO value excludes CANCELLED orders.',
          'Inventory value is the latest snapshot, never a sum over time. Attendance rate is (present + late) / all records.',
          'Each KPI has a catalogue code and a 2025 reference value, for example net revenue Rp 54.27T and attendance 82.04%.',
        ],
      },
      {
        heading: 'Limitations',
        items: [
          'The data is synthetic, so there is no before-and-after impact to report.',
          'Neither workbook is published to a server yet: the Power BI report is a local PBIP project and the Tableau workbooks run in Desktop.',
          'Quarantine tables have no date or branch keys, so the Data Quality pages ignore the Year and Branch filters.',
        ],
      },
    ],
    note: 'All data is synthetic, modelled on the structure of an automotive distribution group. The project is not affiliated with Astra International and uses no internal data or systems.',
    subprojects: [
      {
        label: 'Power BI',
        kind: 'Astra Monitoring · 8 pages · DirectQuery semantic model',
        text: 'An eight-page report on a dark ops-console theme: an executive overview, then Sales, Service, Procurement, Inventory, People, Expenses and Data Quality. Each area has its own accent colour; red is kept for alerts only.',
        sections: [
          {
            heading: 'Data model',
            items: [
              '23 tables and 38 relationships (one inactive). 21 tables run in DirectQuery; the Date and Branch dimensions are imported.',
              '51 DAX measures in display folders per area, added through the Power BI Modeling MCP.',
              'No tables or columns were changed.',
              'Inventory measures are semi-additive: they read the latest snapshot in the current filter context.',
            ],
          },
          {
            heading: 'Design',
            items: [
              'Overview answers in ten seconds: KPIs from every area, sales against expenses, a branch scorecard and three alert cards.',
              'Every area page ends in an action list: top salespeople, open service orders, overdue POs, SKUs below reorder, most absences, top vendors, open data-quality issues.',
              'Page navigator across the top, Year and Branch slicers top right, 1920 × 1080 on a 12 × 12 grid.',
            ],
          },
          {
            heading: 'Constraints handled',
            items: [
              'DirectQuery speed: at most 12 visuals per page.',
              'Blank foreign keys (93 sales and 23 procurement rows) stay visible as "(Blank)" instead of being hidden.',
            ],
          },
        ],
        gallery: {
          dir: 'astra-powerbi',
          images: [
            { file: '1.png', alt: 'Power BI overview page: KPIs from every area, net sales against expenses by month, net sales by branch, a branch scorecard and alert cards for overdue POs, SKUs below reorder and open quarantine rows' },
            { file: '2.png', alt: 'Power BI sales page: net sales, year-on-year change, gross margin, transactions and units, with breakdowns by category, payment method and customer type and a top 10 salespeople table' },
            { file: '3.png', alt: 'Power BI service page: service revenue, orders, open orders and completion rate, labour against parts by branch and a list of open service orders' },
            { file: '4.png', alt: 'Power BI procurement page: PO spend, open and overdue POs, overdue cost, PO spend by month and product category, top 10 suppliers and an overdue PO list' },
            { file: '5.png', alt: 'Power BI inventory page: stock value, units on hand and low-stock share by warehouse and category, with a list of SKUs below reorder point' },
            { file: '6.png', alt: 'Power BI people page: headcount, late and absence rates, attendance status by branch, headcount by department and employees with the most absences' },
            { file: '7.png', alt: 'Power BI expenses page: approved and pending expenses, rejection rate, breakdowns by category and department and the top 15 vendors' },
            { file: '8.png', alt: 'Power BI data quality page: open quarantine rows by source table and age, the quarantine lifecycle and open issues with their remediation' },
          ],
        },
      },
      {
        label: 'Tableau',
        kind: 'Two workbooks · Standard Schema and Star Schema',
        text: 'The same questions built twice in Tableau, to compare two ways of modelling the data. The Standard Schema workbook has eight dashboards, one per area. The Star Schema workbook puts every area in one model, so a single filter can compare areas side by side.',
        sections: [
          {
            heading: 'Standard Schema',
            items: [
              'Nine live data sources, one reporting view each, with no relationships between them because each view has its own grain.',
              'Year, Branch, Category and Warehouse are parameters, so one control filters every source. Each KPI has current-year, prior-year and change calculations.',
              'Eight 1600 × 900 dashboards: Overview, Sales, Service, Procurement, Inventory, People, Expenses and Data Quality.',
            ],
          },
          {
            heading: 'Star Schema',
            items: [
              'One data source: nine fact views and four shared dimensions (date, branch, product category, source table) joined by 16 relationships in the logical layer, never physical joins, so each fact keeps its own grain.',
              'Star Overview compares areas: net revenue against approved OpEx by month and branch, revenue against attendance, committed PO value against stock value.',
              'KPI Check puts every catalogue KPI next to its 2025 reference value, to prove the model reproduces the numbers. A Data Model page documents the facts, dimensions and rules.',
            ],
          },
          {
            heading: 'Challenges and fixes',
            items: [
              'Slow queries: dimension filters joined back to themselves and ran 30 to 60 seconds, hitting the 60-second timeout. A scope condition per fact brought the slowest query to 11 seconds, with no timeouts.',
              'The connection pooler failed with "prepared statement already exists". Switching from the transaction pooler to the session pooler fixed it.',
              'Dimensions built with UNION hit the statement timeout, so branch, category and source table became fixed value lists. The date dimension is a generated series.',
              'The generated workbook XML is checked against the Tableau 2026.3 schema before it is opened.',
            ],
          },
        ],
        gallery: {
          dir: 'astra-tableau',
          images: [
            { group: 'Standard Schema', file: 'data-1.png', alt: 'Tableau overview dashboard: net revenue, service revenue, committed PO value, inventory value, approved OpEx and attendance, monthly trends and red alert bars for overdue POs, low stock and open quarantine rows' },
            { group: 'Standard Schema', file: 'data-2.png', alt: 'Tableau sales dashboard: completed transactions, average order value, gross margin and cancellation rate with trend and breakdowns' },
            { group: 'Standard Schema', file: 'data-3.png', alt: 'Tableau service dashboard: completed service orders, parts share of revenue and average order value by branch and service type' },
            { group: 'Standard Schema', file: 'data-4.png', alt: 'Tableau procurement dashboard: PO count, units ordered, POs by status and PO value by payment terms' },
            { group: 'Standard Schema', file: 'data-5.png', alt: 'Tableau inventory health dashboard: inventory value, units on hand, items below reorder point, stock value by warehouse and category' },
            { group: 'Standard Schema', file: 'data-6.png', alt: 'Tableau people and attendance dashboard: attendance, late and absence rates, attendance by month and branch, late rate by department' },
            { group: 'Standard Schema', file: 'data-7.png', alt: 'Tableau expenses dashboard: approved OpEx, approved claims, pending OpEx and approved share, by month, category, department and branch' },
            { group: 'Standard Schema', file: 'data-8.png', alt: 'Tableau data quality quarantine monitor: rows to fix, rows graduated, load rate, open rows by validation rule, source table and age' },
            { group: 'Star Schema', file: 'star-1.png', alt: 'Tableau star schema cross-area view: KPIs from six areas, net revenue against approved OpEx by month and branch, revenue against attendance, committed PO value against stock value' },
            { group: 'Star Schema', file: 'star-2.png', alt: 'Tableau KPI check: every catalogue KPI with its 2025 reference value in brackets, dated KPIs on the left and snapshot KPIs on the right' },
            { group: 'Star Schema', file: 'star-3.png', alt: 'Tableau data model page: nine fact views and their relationships to the date, branch, product category and source table dimensions, plus the filter rules' },
          ],
        },
      },
    ],
    tags: ['Power BI', 'DAX', 'Tableau', 'PostgreSQL', 'Supabase', 'Python', 'Star schema'],
  },
  {
    title: 'AI Sales Intelligence Telco',
    kind: 'WhatsApp sales assistant prototype · 2026',
    text: 'A WhatsApp assistant for a telecom distribution team in East Java. Field sales record sell-in and ask about stock, targets and rankings in chat. The AI sits behind tools, not in front of the data.',
    goal: 'Let a sales team work from WhatsApp without trusting a language model with the numbers: every figure in a reply comes from the database and is checked before the message is sent.',
    infrastructure: [
      'WhatsApp Cloud API reaches a FastAPI service through a Cloudflare named tunnel. The webhook verifies the HMAC signature on the raw body and drops duplicates.',
      'n8n routes each message to one of three lanes: quick commands, sell-in input or the AI Agent. It also runs the daily target nudges and an outbox dispatcher every 20 seconds.',
      'PostgreSQL 17 is the source of truth for master data, transactions, the stock ledger, queues, quotas and chat memory.',
      'The AI Agent reads through five read-only tools bound to the current request. Models are reached through a gateway with a backup route.',
      'Google Sheets holds the sell-in recap, and a React dashboard serves supervisors.',
    ],
    flow: [
      'A sales rep sends a WhatsApp message.',
      'The API verifies the signature, identifies the sender and role, and queues the message. Authorization is deny by default.',
      'The n8n router picks a lane: quick command, sell-in input or AI Agent.',
      'Sell-in becomes a draft. After the rep confirms, it is written to the stock ledger and the recap sheet.',
      'For a question, the agent calls its tools and drafts an answer. The API checks every number against the evidence from that turn; if one fails, a standard report is sent instead.',
      'The reply leaves through the outbox to WhatsApp.',
    ],
    note: 'Runs on 500,000 synthetic transactions across 38 regencies and cities, 666 districts and 120 outlets, with five roles from Sales to Head of Region and 125 automated tests. Region names are real; outlets, people and transactions are fictional.',
    tags: ['n8n', 'FastAPI', 'PostgreSQL', 'WhatsApp Cloud API', 'AI agent'],
    href: 'https://github.com/farisradifana/ai-sales-telco',
    linkLabel: 'View the repository on GitHub',
    gallery: {
      dir: 'telco',
      images: [
        { file: 'cover.png', alt: 'Title card of the AI Sales Intelligence Telco prototype' },
        { file: 'n8n-workflow.png', alt: 'n8n canvas showing all workflow lanes: message router, sell-in input, AI Agent, quick commands, target nudges and outbox' },
        { file: 'demo-n8n-lanes.png', alt: 'Demo video frame of the n8n workflow lanes handling a message' },
        { file: 'demo-chat-sales.png', alt: 'WhatsApp chat where a sales rep records sell-in and gets a confirmation' },
        { file: 'demo-chat-head-of-region.png', alt: 'WhatsApp chat where a Head of Region asks for a regional sales report' },
        { file: 'explainer-message-flow.png', alt: 'Diagram of the message flow from WhatsApp through the API and n8n back to the reply' },
        { file: 'explainer-database.png', alt: 'Diagram of the PostgreSQL database as the single source of truth' },
        { file: 'explainer-roles.png', alt: 'Diagram of the five user roles and what each may see' },
        { file: 'explainer-guardrail.png', alt: 'Diagram of the guardrail that checks every number in an AI reply against database evidence' },
      ],
    },
  },
  {
    title: 'Kata10',
    kind: 'English vocabulary web app · live at kata10.id · 2026',
    text: 'An English vocabulary app for Indonesian learners: ten words a day, spaced review, daily grammar, speaking practice, games and AI practice tools, with a free plan and a one-time Lifetime plan.',
    goal: 'Make vocabulary stick with a habit small enough to keep: ten new words a day, then review on a fixed schedule until each word is remembered.',
    infrastructure: [
      'Next.js App Router with Server Actions, React 19, TypeScript and Tailwind CSS 4, running on Cloudflare Workers through OpenNext.',
      'Supabase for Postgres, Google sign-in and storage. Every table has row-level security, and plan limits are enforced in the database.',
      'Lynk.id payments: a signed, idempotent webhook activates the Lifetime plan and AI credit packs.',
      'AI Labs call Claude and Gemini models and are metered by credits. Word audio is generated ahead of time.',
      'Vitest unit tests plus database tests that exercise the security policies.',
    ],
    automation: [
      'Cloudflare Cron Triggers call the app routes with a shared secret: a daily operations check, Telegram vocabulary lessons three times a day, and a social metrics sync at 18:30 WIB.',
      'Scheduled jobs in Postgres (pg_cron) close the Daily Arcade ranking each night, award the weekly leaderboard on Monday and queue push reminders three times a day.',
      'A GitHub Actions workflow adds new speaking content once a day and reports the result to the team Telegram group.',
      'When a scheduled run has not started, the team gets a Telegram alert with a run-now button.',
    ],
    flow: [
      'The learner signs in with Google and picks a level, mapped to CEFR A1 to C2.',
      'Daily 10: ten new words through four exercise types, graded on the server.',
      'Words come back for review after 1, 3, 7, 14 and 30 days, weakest first.',
      'Ten grammar questions follow the review, each explained after the set.',
      'Finishing the day opens the Play Zone. AI Labs and Video Shadowing add sentence, listening and speaking practice.',
      'XP from each step feeds a weekly leaderboard.',
    ],
    note: 'Also includes a referral program and an admin area for payments, vocabulary, arcade, video and marketing.',
    tags: ['Next.js', 'Supabase', 'Cloudflare Workers', 'Payments', 'AI'],
    href: 'https://kata10.id',
    linkLabel: 'Visit kata10.id',
    gallery: {
      dir: 'kata10',
      images: [
        { group: 'Landing page', file: 'landing-1-hero.png', alt: 'Kata10 landing page hero with the ten words a day promise' },
        { group: 'Landing page', file: 'landing-2-how-it-works.png', alt: 'Landing page section explaining how daily learning works' },
        { group: 'Landing page', file: 'landing-3-grammar.png', alt: 'Landing page section on the ten daily grammar questions' },
        { group: 'Landing page', file: 'landing-4-leaderboard.png', alt: 'Landing page section showing the weekly leaderboard' },
        { group: 'Landing page', file: 'landing-5-speaking.png', alt: 'Landing page section on speaking practice' },
        { group: 'Landing page', file: 'landing-6-play-zone.png', alt: 'Landing page section introducing the Play Zone games' },
        { group: 'Landing page', file: 'landing-7-ai-labs.png', alt: 'Landing page section listing the five AI Labs tools with their credit cost' },
        { group: 'Learn path', file: 'app-belajar-demo.png', alt: 'Belajar, from the product demo: word card for improve with its meaning quiz answered' },
        { group: 'Learn path', file: 'app-review-demo.png', alt: 'Review, from the product demo: nine words ready to review, scheduled automatically, with the four strength stages' },
        { group: 'Learn path', file: 'app-grammar.jpg', alt: 'Grammar, from the launch video in dark theme: answer explanation for a pronoun question with the rule, sentence formula, everyday example and the wrong and right versions' },
        { group: 'Learn path', file: 'app-learning-path.png', alt: 'Progress page with streak, vocabulary strength, daily activity, grammar mastery, the learning path stages and progress per category' },
        { group: 'Play Zone', file: 'app-play-zone.png', alt: 'Play Zone page with the Vocabulary Adventure and Daily Arcade games, both open to play' },
        { group: 'Play Zone', file: 'app-adventure-island.png', alt: 'Explorer Island in Vocabulary Adventure: the weekly island map with ten numbered checkpoints' },
        { group: 'Play Zone', file: 'app-weekly-adventure.png', alt: 'Petualangan Mingguan: seven themed chapters, one per day, each with its own game mode' },
        { group: 'Play Zone', file: 'app-daily-arcade.png', alt: 'Daily Arcade page for the Vocabulary Dash challenge with the rules for the one daily attempt' },
        { group: 'Video Shadowing', file: 'app-shadowing-session.jpg', alt: 'Video Shadowing tab with the video, playback controls and the sentence list with phonetics' },
        { group: 'Video Shadowing', file: 'app-video-dictation.jpg', alt: 'Dictation tab where the learner fills in missing words after hearing the sentence' },
        { group: 'Video Shadowing', file: 'app-video-ai-talk.jpg', alt: 'AI Talk tab for a conversation in English about the video with a tutor' },
        { group: 'Video Shadowing', file: 'app-video-vocabulary.jpg', alt: 'Vocabulary tab listing words and phrases from the video by level, with a practice set' },
        { group: 'Video Shadowing', file: 'app-video-grammar.jpg', alt: 'Grammar tab listing grammar structures found in the video with example sentences' },
        { group: 'Marketing dashboard', file: 'app-marketing-dashboard.jpg', alt: 'Analisis dan Marketing admin page: connected Instagram, Facebook, Threads and TikTok accounts with 30-day posts, views and interactions, plus results per content pillar and per format' },
      ],
    },
  },
  {
    title: 'Radifan AI Agent',
    kind: 'Personal multi-agent assistant on Telegram · 2026',
    text: 'A private assistant that runs as a team of three Telegram bots. One orchestrator reads my message, delegates the work to two coding agents, Claude Code and Antigravity, and reports back in the group. It also watches my server and backs up its own memory.',
    goal: 'Hand over real work from a phone: ask in plain Indonesian, follow each step in the chat, and stop it at any time.',
    infrastructure: [
      'n8n on an Ubuntu VPS, deployed with Coolify, receives the Telegram messages and runs the orchestrator around the clock.',
      'A Node.js and TypeScript bridge on my PC runs the Claude Code and Antigravity command-line tools. n8n reaches it through a Cloudflare Tunnel with a shared secret.',
      'Supabase PostgreSQL keeps the chat history and long-term facts, so the agents remember earlier work.',
      'A read-only Python monitor on the VPS reports server health and security status.',
    ],
    flow: [
      'I send a message in the Telegram group. Only allow-listed users get an answer.',
      'The orchestrator loads its memory, then answers directly or picks an agent for the task.',
      'The agent works on the PC and posts its start, result or alert under its own bot name.',
      'The orchestrator reads the result and decides: next step, other agent, or done. A step limit prevents endless loops.',
      'A final summary in Indonesian closes the task.',
    ],
    automation: [
      'Every Sunday at 02:00 the assistant memory is exported and uploaded to Google Drive, with a Telegram confirmation. The app can only reach files it created itself.',
      'Database storage is checked every six hours, and a low-space alert goes to Telegram.',
      'Chat commands report server load, disk and containers, firewall and login security, memory use and model limits.',
      'A stop command interrupts running agents at once, including the processes they started.',
    ],
    note: 'Single-owner system: the bots are private, and the link opens the public information page with its privacy policy and terms. If the PC is offline, the orchestrator still answers and says so.',
    tags: ['n8n', 'TypeScript', 'Node.js', 'Telegram Bot API', 'PostgreSQL', 'Cloudflare Tunnel', 'AI agent'],
    href: 'https://agent.farisradifana.my.id/',
    linkLabel: 'Visit agent.farisradifana.my.id',
  },
  {
    title: 'AI Job Apply Automation',
    kind: 'Python CLI with a browser agent · 2026',
    text: 'Finds jobs, scores them against candidate criteria, verifies each on the real application page and records every result in a tracker. A job counts as applied only after the confirmation page is seen.',
    tags: ['Python', 'Automation', 'Scoring', 'Tracker'],
    href: '/blueprint/ai-job-apply/',
    linkLabel: 'View the system blueprint',
  },
  {
    title: 'Portfolio and application analytics',
    kind: 'This site · 2026',
    text: 'A static site on Cloudflare Workers with a job-application dashboard: KPIs, funnel, heatmap and insights computed from the tracker data. The public view is built from the real tracker of companies already applied to.',
    tags: ['Astro', 'TypeScript', 'Cloudflare Workers', 'SVG charts'],
    href: '/dashboard/',
    linkLabel: 'Open the dashboard',
  },
  {
    title: 'GitHub repository dashboard',
    kind: 'GitHub · 2026',
    text: 'An interactive dashboard of my GitHub account: my own projects, forks and starred repositories, grouped by topic. KPI tiles, a category filter, search and sorting; the Refresh button pulls live data from the public GitHub API.',
    tags: ['HTML', 'JavaScript', 'GitHub REST API'],
    href: '/github-dashboard/',
    linkLabel: 'Open the dashboard',
  },
];

/** Self-assessed proficiency, set by the site owner. */
export const skills = [
  { name: 'SQL / PostgreSQL', level: 90 },
  { name: 'Power BI', level: 90 },
  { name: 'Python / Pandas', level: 85 },
  { name: 'Power Query', level: 85 },
  { name: 'Tableau', level: 80 },
  { name: 'BigQuery', level: 75 },
  { name: 'KNIME', level: 75 },
  { name: 'n8n', level: 75 },
];

export const skillChips = [
  'Data Analysis', 'Business Intelligence', 'Business Planning', 'Sales Performance Analysis',
  'KPI Monitoring', 'Revenue Analysis', 'Distribution Analysis', 'Budget Monitoring',
  'Dashboard Development', 'Reporting Automation', 'Data Cleaning', 'Data Validation',
];

export const languages = ['Bahasa Indonesia (native)', 'English (intermediate)'];

export const education = [
  { degree: 'B.Eng. Telecommunications Engineering', school: 'Telkom University', period: '2023 – 2026', note: 'GPA 3.45 / 4.00' },
  { degree: 'Diploma III, Telecommunications Engineering', school: 'Telkom University', period: '2013 – 2016', note: 'GPA 3.41 / 4.00' },
];

export const certifications = [
  { name: 'n8n Quickstart Course', date: 'Oct 2026' },
  { name: 'AI-Driven Analytics', issuer: 'SkillHacks', date: 'Oct 2024' },
  { name: 'Convincing Communication through Data-Driven Storytelling', issuer: 'Skill Hack', date: 'Oct 2024' },
  { name: 'Mastering Power BI: Essential Skills for Data Analysts', date: 'Jun 2023' },
];

export const beyond = {
  title: 'Life beyond the dashboards.',
  text: 'I enjoy exploring new places, experiencing different perspectives, and taking time to recharge. Because life is more than just work and numbers.',
  note: 'A little reminder to enjoy the journey.',
  alt: 'Faris standing with arms crossed at the cliff-top viewpoint above Kelingking Beach, Nusa Penida, turquoise sea below',
};
