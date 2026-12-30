import { EducationItem, Experience } from "@/types";

export const experience: Experience[] = [
  {
    id: "1",
    company: "Anduril Industries",
    logoUrl: "/logos/anduril.svg",
    position: "Software Engineer",
    period: "May 2026 - Present",
    summary:
      "Anduril is a defense technology company building autonomous systems and hardware. I lead the Python-based end-of-line test and burn-in software for Sentry tower pan-tilt units (PTUs), owning it end to end from architecture and station imaging to releases and production floor support alongside factory EOL and MRO technicians.",
    groups: [
      {
        title: "End-of-Line Test & Burn-In Software",
        bullets: [
          "Lead developer of Python-based end-of-line test and burn-in software for Sentry tower pan-tilt units (PTUs)",
          "Modernized the CLI/TUI (Typer, Textual) with live status, resumable runs, and a single run command",
          "Added automated hardware checks and improved factory throughput, helping reach end-of-line coverage goals",
          "Partner daily with production EOL and MRO technicians on trials, staged rollouts, and rapid production triage",
        ],
      },
      {
        title: "Deployment, Releases & CI Governance",
        bullets: [
          "Own how the test software is imaged and flashed onto factory stations across USB and netboot flows, including retries and recovery handling",
          "Run software releases end to end via NixOS station images, release gating, and staged station rollouts",
          "Enforced ruff, pyright, and automated tests in Nix builds with cross-repo version-bump gates",
          "Stood up new test stations and variants, helped launch PTU support at MRO for the latest units, and brought secure boot verification to production units and factory images",
        ],
      },
      {
        title: "Embedded Systems & Production Triage",
        bullets: [
          "Built embedded Rust services and root-caused intermittent, long-running failures in production",
          "Debug embedded Linux issues from application code down to kernel drivers",
        ],
      },
    ],
    tags: [
      "Python",
      "Rust",
      "Nix / NixOS",
      "Embedded Linux",
      "Hardware Integration",
      "Test Automation",
      "Typer / Textual",
      "CI/CD",
      "Secure Boot",
    ],
  },
  {
    id: "2",
    company: "HRL Laboratories",
    logoUrl: "/logos/hrl.png",
    position: "Staff Fullstack Engineer",
    period: "July 2021 - April 2026",
    summary:
      "HRL is a world leader in silicon-based spin qubits for quantum computing. I helped in many ways, primarily serving as lead architect and developer of a Python-based testing framework used on both new and existing systems for fully automated whole-wafer and packaged-device testing.",
    groups: [
      {
        title: "Lead developer on Python-based automated wafer probing framework",
        bullets: [
          "Doubled throughput on legacy systems while achieving near-theoretical runtimes on newer systems",
          "Designed centralized control architecture enabling single-host operation of multiple probe stations",
          "Built a hardware abstraction layer with instrument mocking for full CI/CD testing and rapid iteration",
          "Partnered with physicists to qualify hardware, explore results, and design scalable test architectures",
          "Implemented Pydantic-driven configurations, Typer-based CLIs, and MS SQL + HDF5-backed data pipelines",
        ],
      },
      {
        title:
          "Fullstack developer on real-time data acquisition and visualization platforms for quantum-relevant data",
        bullets: [
          "Created a universal, cross-network device visualizer for semiconductors using WKB polygons from a database",
          "Built Monaco-based REPL frontend and Python backend with custom data serialization for experiment control",
          "Implemented real-time plotting and analysis tools using Plotly, WebSockets, Vue, and IPC",
          "Created tools to visualize device yield by overlaying database-aggregated test results on devices",
        ],
      },
      {
        title: "Mentorship, Operator Enablement & Recognition",
        bullets: [
          "Mentored numerous engineers and created instrument demos, system simulations, and lot-split tracking tools to simplify SQL access and accelerate operator onboarding",
          "Recipient of the 2024 HRL Award for 'Work Excellence by an Individual or Team on Critical Programs'",
          "Promoted off-cycle twice",
        ],
      },
    ],
    tags: [
      "Python",
      "TypeScript",
      "FastAPI",
      "Vue / Quasar",
      "Pydantic",
      "Typer",
      "MS SQL / HDF5",
      "WebSockets",
      "Plotly",
      "Hardware Integration",
    ],
  },
  {
    id: "3",
    company: "Applied Invention",
    logoUrl: "/logos/applied-invention.png",
    position: "Senior Software Engineer",
    period: "June 2014 - June 2021",
    summary:
      "Applied Invention partners with large enterprises to design and deliver solutions to complex technical challenges. Most of my work centered on three major initiatives:",
    groups: [
      {
        title: "Computer Vision Aquaculture Project",
        bullets: [
          "Lead architect and developer on an image annotation website using Angular, Flask, PostgreSQL, and AWS",
          "Worked extensively with internal annotators to refine the annotation user experience",
          "Imported and cleaned training data from third-party sources alongside the annotation team",
          "Built a pipeline monitoring dashboard to track annotator performance and inspect anomalies",
          "Developed computer vision models for multi-label recognition, quality filtering, and image scoring",
          "Helped build an ML data pipeline on Pachyderm, AWS, and Kubernetes operating at ~400 pods",
        ],
      },
      {
        title: "Rental Forecasting Project",
        bullets: [
          "Joined the team to resolve performance bottlenecks and expand the forecasting system nationwide",
          "Delivered a 50x speedup through query optimization, parallel execution, memoization, profiling, and NumPy",
          "Automated model accuracy checks and Slack reporting for discrepancies and result summaries",
        ],
      },
      {
        title: "Geospatial Simulation Development",
        bullets: [
          "Built GIS scenario-planning tools using Cesium.js, Unreal Engine 4, and in-house C++ engines",
          "Implemented custom shaders, dynamic terrain layer switching, dynamic cameras, and time sliders",
          "Built a file-system diagnostics website for a map server covering tile caching and drive health",
        ],
      },
    ],
    tags: [
      "Python",
      "JavaScript",
      "C++",
      "Angular",
      "Flask",
      "PostgreSQL",
      "OpenCV",
      "NumPy",
      "AWS",
      "Kubernetes",
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: "University of California, Riverside",
    degree: "B.S. in Mechanical Engineering, Minor in Computer Science",
    period: "September 2008 - December 2013",
  },
];
