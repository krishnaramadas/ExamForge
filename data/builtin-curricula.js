window.BUILTIN_CURRICULA = {
  "GitHub Certified: Agentic AI Developer (GH-600)": {
    slug: "github-gh-600",
    examName: "GitHub Certified: Agentic AI Developer (GH-600)",
    aliases: ["GitHub Agentic AI (GH-600)", "GH-600", "Developing in Agentic AI Systems"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Exam GH-600 (Developing in Agentic AI Systems) validates operating, integrating, supervising, and governing AI agents using GitHub as the system of record and control plane. (120 minutes, passing score: 700+, Pearson VUE, 12-month validity).",
      questionPattern: {
        style: "scenario-based",
        mix: "75% SDLC & GitHub agentic workflow scenarios, 25% MCP, security & evaluation concepts",
        description: "Scenario-based engineering questions covering GitHub Copilot agent mode, MCP servers & permissions, Copilot Memory & session state, multi-agent handoffs, evaluation traces, and PR/least-privilege guardrails."
      },
      domains: [
        {
          name: "Domain 1: Prepare Agent Architecture and SDLC Processes",
          weight: "15-20%",
          topics: [
            "Separating planning from execution",
            "Validating structured plans & output schemas",
            "SDLC workflow parameters (issues, branches, PRs, Actions)",
            "Repository instruction files & prompt templates",
            "Human-in-the-loop touchpoints & inspectable artifacts"
          ]
        },
        {
          name: "Domain 2: Implement Tool Use and Environment Interaction",
          weight: "20-25%",
          topics: [
            "Configuring built-in & custom agent tools",
            "Model Context Protocol (MCP) servers, registries & allowlists",
            "Scoping agent actions to repositories & branches",
            "Autonomous commits, branches & pull requests",
            "Running agents in CI/CD workflows"
          ]
        },
        {
          name: "Domain 3: Manage Memory, State, and Execution",
          weight: "10-15%",
          topics: [
            "Short-term context vs. long-term memory (Copilot Memory)",
            "Session lifecycles, resumption & durable artifacts",
            "Mitigating context drift",
            "Monitoring run loops, step limits, tokens & timeouts",
            "Asynchronous triggers, webhooks & error recovery"
          ]
        },
        {
          name: "Domain 4: Perform Evaluation, Error Analysis, and Tuning",
          weight: "15-20%",
          topics: [
            "Defining success criteria & evaluation metrics",
            "Inspecting execution logs, traces & tool-call outputs",
            "Automated scanning signals & PR artifact review",
            "Root-cause analysis on degraded agent runs",
            "Tuning instructions, memory & prompt parameters"
          ]
        },
        {
          name: "Domain 5: Orchestrate Multi-Agent Coordination",
          weight: "15-20%",
          topics: [
            "Planner-worker & reviewer-auditor-consolidator patterns",
            "Adding, updating & retiring specialized agents",
            "Agent handoffs & conflict recovery",
            "Coordinating shared repo state & concurrent branches",
            "Operational observability across multi-agent jobs"
          ]
        },
        {
          name: "Domain 6: Implement Guardrails and Accountability",
          weight: "10-15%",
          topics: [
            "Classifying actions by operational & security risk",
            "Least-privilege permissions & secret protection",
            "Preventing prompt injection & out-of-bounds access",
            "PR governance (CODEOWNERS, branch rules, checks)",
            "Audit logs, provenance & human approval gates"
          ]
        }
      ]
    },
    notes: [
      {
        id: "gh-600-official-resources",
        title: "GitHub GH-600 — Official Study Resources & Exam Snapshot",
        text: "# GitHub Certified: Agentic AI Developer (Exam GH-600)\n\n- **Exam Title:** Developing in Agentic AI Systems\n- **Level:** Intermediate (recommended: SDLC, GitHub workflows, and GitHub Copilot experience)\n- **Duration:** 120 minutes | **Passing Score:** 700+ | **Delivery:** Pearson VUE\n- **Validity:** 12 months (renewed via free online assessment on Microsoft Learn)\n\n## Official Links\n- GitHub Certification Page: https://learn.github.com/certification/AGENTIC\n- Microsoft Learn GH-600 Hub: https://learn.microsoft.com/en-us/credentials/certifications/agentic-ai-developer/\n- GH-600 Study Guide: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-600\n- AI Agents for Beginners: https://github.com/microsoft/ai-agents-for-beginners"
      }
    ],
    questions: []
  }
};

window.BUILTIN_VIDEOS = [
  {
    id: "TqC1qOfiVcQ",
    title: "Claude Agent SDK [Full Workshop] — Thariq Shihipar",
    channel: "Anthropic",
    tags: ["claude", "agent", "ccdv", "ccar", "ccao", "anthropic"],
    sectionTags: ["agent", "orchestration", "workflow", "architecture", "claude code", "evaluation", "debugging"]
  },
  {
    id: "aZLr962R6Ag",
    title: "Building with MCP and the Claude API",
    channel: "Anthropic",
    tags: ["claude", "mcp", "api", "ccdv", "ccar", "anthropic"],
    sectionTags: ["mcp", "tool", "integration", "application", "api", "prompt", "context", "security"]
  },
  {
    id: "EFmdQfFnPbY",
    title: "Claude Agent SDK Explained: Agent Loop, Subagents, Hooks & MCP",
    channel: "YouTube",
    tags: ["claude", "agent", "mcp", "ccdv", "ccar", "anthropic"],
    sectionTags: ["agent", "orchestration", "subagent", "tool", "mcp", "guardrail", "memory", "context"]
  },
  {
    id: "c3Cn4xYfxJY",
    title: "AWS Certified Solutions Architect – Associate (SAA-C03) Full Course",
    channel: "freeCodeCamp.org",
    tags: ["aws", "saa", "solutions architect", "developer", "sysops", "cloud practitioner"],
    sectionTags: ["resilient", "architecture", "security", "cost", "high-performing", "networking", "storage", "compute"]
  },
  {
    id: "WZeZZ8_W-M4",
    title: "AWS Certified AI Practitioner (AIF-C01) Full Course",
    channel: "freeCodeCamp.org",
    tags: ["aws", "ai practitioner", "aif", "mla", "aip", "aib", "machine learning", "generative ai"],
    sectionTags: ["ai", "ml", "generative", "foundation model", "responsible", "security", "governance", "bedrock"]
  },
  {
    id: "OlAmyf8_4O4",
    title: "Google Cloud Associate Cloud Engineer Full Course",
    channel: "freeCodeCamp.org",
    tags: ["google cloud", "gcp", "cloud architect", "cloud engineer", "security", "devops", "network", "workspace", "generative ai leader"],
    sectionTags: ["cloud", "iam", "network", "compute", "gke", "operations", "security", "architecture"]
  },
  {
    id: "2crRF0euwCY",
    title: "Google Cloud Professional Data Engineer Full Course",
    channel: "YouTube",
    tags: ["google cloud", "gcp", "data engineer", "machine learning"],
    sectionTags: ["data", "pipeline", "ingestion", "storage", "analytics", "processing", "machine learning"]
  },
  {
    id: "FDkIgFUi1y8",
    title: "Google Cloud Professional Data Engineer Course & Practice",
    channel: "YouTube",
    tags: ["google cloud", "gcp", "data engineer"],
    sectionTags: ["data", "pipeline", "bigquery", "pubsub", "dataflow", "reliability", "security"]
  },
  {
    id: "0Hd5vYqin7w",
    title: "Databricks Data Engineer Associate Certification Course",
    channel: "freeCodeCamp.org",
    tags: ["databricks", "spark", "delta", "data engineer", "genai", "context engineer", "machine learning", "dbt"],
    sectionTags: ["lakehouse", "spark", "delta", "elt", "etl", "pipeline", "governance", "unity catalog", "data"]
  },
  {
    id: "0Knf9nub4-k",
    title: "Microsoft Azure Administrator (AZ-104) Study Course",
    channel: "John Savill",
    tags: ["azure", "az-104", "az-900", "ai-900", "ai-901", "ai-103", "ai-200", "ai-300"],
    sectionTags: ["identity", "governance", "storage", "compute", "networking", "monitoring", "ai", "agent"]
  },
  {
    id: "OUb9_Mwyyc4",
    title: "Snowflake SnowPro Core Full Course",
    channel: "YouTube",
    tags: ["snowflake", "snowpro"],
    sectionTags: ["architecture", "security", "performance", "data loading", "transformation", "data protection", "sharing"]
  },
  {
    id: "Fr9GqFwl6NM",
    title: "Certified Kubernetes Administrator (CKA) Full Course",
    channel: "freeCodeCamp.org",
    tags: ["kubernetes", "cka"],
    sectionTags: ["cluster", "workload", "scheduling", "services", "networking", "storage", "troubleshooting"]
  },
  {
    id: "ZxxFXLH6Z1g",
    title: "GitHub Copilot & Agentic AI Workflows (GH-600)",
    channel: "YouTube",
    tags: ["github", "gh-600", "agentic", "copilot"],
    sectionTags: ["sdlc", "agent", "tool", "mcp", "memory", "state", "evaluation", "multi-agent", "guardrail"]
  }
];
