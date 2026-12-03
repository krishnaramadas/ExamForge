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
  },
  "NVIDIA-Certified Professional: Generative AI LLMs (NCP-GENL)": {
    slug: "nvidia-ncp-genl",
    examName: "NVIDIA-Certified Professional: Generative AI LLMs (NCP-GENL)",
    aliases: ["NVIDIA NCP-GENL", "NCP-GENL", "NVIDIA-Certified Professional: Generative AI LLMs (NCP-AAI)", "NVIDIA NCP-AAI"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "NVIDIA-Certified Professional: Generative AI LLMs (NCP-GENL) covers 10 technical domains across 60–70 questions (120 minutes, Certiverse, 2-year validity), with over half focused on optimization, GPU scaling, prompting, and fine-tuning.",
      questionPattern: {
        style: "scenario-based",
        mix: "65% applied LLM engineering & NVIDIA stack scenarios, 35% transformer & optimization theory",
        description: "Technical questions testing TensorRT-LLM quantization, multi-GPU parallelism, PEFT/NeMo Customizer fine-tuning, NeMo Curator, Triton/NIM deployment, evaluation metrics, and NeMo Guardrails."
      },
      domains: [
        { name: "1. Model Optimization", weight: "17%", topics: ["Quantization (PTQ, QAT, NVFP4)", "Pruning & Sparsity", "TensorRT-LLM", "Latency & Throughput Tuning"] },
        { name: "2. GPU Acceleration & Optimization", weight: "14%", topics: ["Multi-GPU Distributed Training", "Tensor & Pipeline Parallelism", "Memory & Batch Optimization", "Performance Profiling"] },
        { name: "3. Prompt Engineering", weight: "13%", topics: ["Zero/One/Few-Shot Learning", "Chain-of-Thought (CoT)", "Prompt Tuning", "Domain Adaptation & Output Control"] },
        { name: "4. Fine-Tuning", weight: "13%", topics: ["PEFT (LoRA, QLoRA, p-tuning)", "Supervised Fine-Tuning (SFT)", "RLHF", "NeMo Customizer"] },
        { name: "5. Data Preparation", weight: "9%", topics: ["Pre-Training Curation", "Deduplication (MinHash, Semantic Embeddings)", "Tokenization & Vocabulary Management", "NeMo Curator"] },
        { name: "6. Model Deployment", weight: "~9%", topics: ["Containerized Inference Pipelines", "Kubernetes", "NVIDIA Triton Inference Server", "NIM Microservices"] },
        { name: "7. Production Monitoring & Reliability", weight: "~8%", topics: ["Real-Time Telemetry", "Scaling", "Drift Detection", "Model Updates"] },
        { name: "8. Evaluation", weight: "7%", topics: ["BLEU & ROUGE", "Perplexity", "Benchmarking", "Error Analysis"] },
        { name: "9. LLM Architecture", weight: "6%", topics: ["Transformer Internals", "Self-Attention", "Encoder-Decoder vs Decoder-Only Models"] },
        { name: "10. Safety & Ethics", weight: "5%", topics: ["Hallucination Mitigation", "Bias Auditing", "NeMo Guardrails"] }
      ]
    },
    notes: [
      {
        id: "ncp-genl-official-resources",
        title: "NVIDIA NCP-GENL — Official Certification Portal",
        text: "# NVIDIA-Certified Professional: Generative AI LLMs (NCP-GENL)\n\n- **Questions:** 60–70 | **Duration:** 120 minutes | **Delivery:** Certiverse | **Validity:** 2 years\n- **Official Portal & Study Guide PDF:** https://www.nvidia.com/en-us/learn/certification/generative-ai-llm-professional/"
      }
    ],
    questions: []
  },
  "NVIDIA-Certified Associate: Generative AI LLMs (NCA-GENL)": {
    slug: "nvidia-nca-genl",
    examName: "NVIDIA-Certified Associate: Generative AI LLMs (NCA-GENL)",
    aliases: ["NVIDIA NCA-GENL", "NCA-GENL"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "NVIDIA-Certified Associate: Generative AI LLMs (NCA-GENL) validates foundational skills in Generative AI, Transformer/LLM architectures, prompt engineering, RAG, fine-tuning, and the NVIDIA AI software stack.",
      questionPattern: {
        style: "mixed",
        mix: "60% conceptual & NVIDIA ecosystem theory, 40% practical application scenarios",
        description: "Foundational questions covering LLM & Transformer fundamentals, prompt engineering, retrieval-augmented generation (RAG), fine-tuning basics, and NVIDIA NeMo/NIM/TensorRT concepts."
      },
      domains: [
        { name: "1. Generative AI & LLM Fundamentals", weight: "25%", topics: ["Transformer Architecture", "Self-Attention & Tokenization", "Pre-training vs Fine-tuning", "Hallucination & Grounding"] },
        { name: "2. Prompt Engineering & Adaptation", weight: "20%", topics: ["Zero/One/Few-Shot Prompting", "Chain-of-Thought", "PEFT & LoRA Basics", "Context Window Management"] },
        { name: "3. Data & Retrieval (RAG)", weight: "20%", topics: ["Embeddings & Vector Search", "Data Curation & Deduplication", "NeMo Curator", "Chunking & Reranking"] },
        { name: "4. NVIDIA AI Platform & Inference", weight: "20%", topics: ["NVIDIA NIM Microservices", "Triton Inference Server", "TensorRT-LLM Basics", "GPU Acceleration"] },
        { name: "5. Evaluation, Safety & Ethics", weight: "15%", topics: ["BLEU, ROUGE & Perplexity", "NeMo Guardrails", "Bias & Responsible AI", "Monitoring"] }
      ]
    },
    notes: [
      {
        id: "nca-genl-official-resources",
        title: "NVIDIA NCA-GENL — Official Certification Portal",
        text: "# NVIDIA-Certified Associate: Generative AI LLMs (NCA-GENL)\n\n- **Official Portal:** https://www.nvidia.com/en-us/learn/certification/generative-ai-llm-associate/"
      }
    ],
    questions: []
  },
  "Databricks Certified Generative AI Engineer Associate": {
    slug: "databricks-genai-engineer",
    examName: "Databricks Certified Generative AI Engineer Associate",
    aliases: ["Databricks GenAI Engineer", "Databricks Generative AI Engineer Associate"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates designing and building production LLM/RAG applications on Databricks using Vector Search, Model Serving, MLflow, and Unity Catalog. (45 scored questions, 90 minutes, 2-year validity).",
      questionPattern: {
        style: "scenario-based",
        mix: "75% Databricks GenAI engineering scenarios, 25% RAG & governance concepts",
        description: "Applied scenarios testing RAG pipelines, chunking/embeddings, Databricks Vector Search, Model Serving, MLflow evaluation, and Unity Catalog governance."
      },
      domains: [
        { name: "1. Design Applications", weight: "14%", topics: ["Prompt Engineering", "RAG Architecture", "Model & Embedding Selection", "Guardrails"] },
        { name: "2. Data Preparation", weight: "14%", topics: ["Unstructured Data Chunking", "Document Parsing", "Databricks Vector Search", "Delta Lake & Embeddings"] },
        { name: "3. Application Development", weight: "30%", topics: ["LLM Chains & Agents", "LangChain / Mosaic AI Agent Framework", "Tool Calling", "Context Assembly"] },
        { name: "4. Assembling and Deploying Apps", weight: "22%", topics: ["Databricks Model Serving", "MLflow Model Packaging", "Endpoint Scaling & Latency", "Foundation Model APIs"] },
        { name: "5. Governance", weight: "8%", topics: ["Unity Catalog Permissions", "Data Privacy & PII", "Access Controls", "Compliance"] },
        { name: "6. Evaluation and Monitoring", weight: "12%", topics: ["MLflow Evaluate", "LLM-as-a-Judge", "Inference Tables", "Lakehouse Monitoring"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Databricks Certified Context Engineer Associate": {
    slug: "databricks-context-engineer",
    examName: "Databricks Certified Context Engineer Associate",
    aliases: ["Databricks Context Engineer", "Databricks Context Engineer Associate"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Evaluates designing, assembling, governing, and optimizing the information that AI agent systems receive at inference time on Databricks.",
      questionPattern: {
        style: "scenario-based",
        mix: "75% agent context & retrieval engineering scenarios, 25% memory & governance concepts",
        description: "Scenarios covering context failure modes, Databricks AI Search & Genie, Lakebase memory, MCP tool context, context compaction, and Unity Catalog governance."
      },
      domains: [
        { name: "1. Foundations of Context Engineering", weight: "16%", topics: ["Context Failure Modes (Poisoning, Distraction, Confusion, Clash)", "Attention Budgets", "Context-Length Degradation"] },
        { name: "2. System Prompt and Instruction Design", weight: "9%", topics: ["Structured Instructions", "Few-Shot Construction", "Behavioral Constraints"] },
        { name: "3. Knowledge Retrieval and Genie Configuration", weight: "20%", topics: ["Databricks AI Search", "Semantic Search & Embeddings", "Genie Spaces & Trusted Business Context"] },
        { name: "4. Memory Architecture with Lakebase and MLflow", weight: "18%", topics: ["Short-Term & Long-Term Memory with Lakebase", "Session Persistence", "MLflow Agent Evaluation & State Tracking"] },
        { name: "5. Tool Design, MCP, and Agent Context", weight: "13%", topics: ["Model Context Protocol (MCP)", "Tool-Result Scoping", "Tool Schemas & Skills"] },
        { name: "6. Context Compression and Compaction", weight: "11%", topics: ["Smart Trimming", "Context Compaction", "Summarization Techniques"] },
        { name: "7. Multi-Agent and Long-Horizon Task Design", weight: "13%", topics: ["Multi-Agent Handoff Contexts", "Long-Horizon Workflows", "Unity Catalog Governance & PII"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Databricks Certified Data Engineer Associate": {
    slug: "databricks-data-engineer-associate",
    examName: "Databricks Certified Data Engineer Associate",
    aliases: ["Databricks DE Associate", "Databricks Data Engineer Associate"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates core data engineering on the Databricks Lakehouse Platform using Spark SQL, PySpark, Delta Lake, Lakeflow Jobs, and Unity Catalog. (45 scored questions, 90 minutes, 2-year validity).",
      questionPattern: {
        style: "practical",
        mix: "60% practical Spark/SQL/Delta scenarios & code snippets, 40% Lakehouse & governance concepts",
        description: "Questions testing PySpark/Spark SQL transformations, Auto Loader, Delta Live Tables / Lakeflow, Unity Catalog permissions, and CI/CD."
      },
      domains: [
        { name: "1. Data Transformation and Modeling", weight: "22%", topics: ["PySpark & Spark SQL", "Medallion Architecture", "Delta Lake Tables & Views", "UDFs & Complex Types"] },
        { name: "2. Data Ingestion and Loading", weight: "21%", topics: ["Auto Loader", "COPY INTO", "Structured Streaming", "Batch & Incremental Ingestion"] },
        { name: "3. Working with Lakeflow Jobs", weight: "16%", topics: ["Multi-Task Workflows", "Job Scheduling & Triggers", "Parameters & Retries", "Alerts"] },
        { name: "4. Governance and Security", weight: "15%", topics: ["Unity Catalog", "Metastores, Catalogs & Schemas", "GRANT / REVOKE", "Row/Column Security"] },
        { name: "5. Implementing CI/CD", weight: "10%", topics: ["Databricks Asset Bundles (DABs)", "Git Folders (Repos)", "Environment Promotion"] },
        { name: "6. Troubleshooting, Monitoring, and Optimization", weight: "10%", topics: ["Spark UI & Query Plans", "Z-Ordering & Liquid Clustering", "OPTIMIZE & VACUUM"] },
        { name: "7. Databricks Intelligence Platform", weight: "6%", topics: ["Workspace Architecture", "Compute Clusters & SQL Warehouses", "Serverless Compute"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Databricks Certified Data Engineer Professional": {
    slug: "databricks-data-engineer-professional",
    examName: "Databricks Certified Data Engineer Professional",
    aliases: ["Databricks DE Professional", "Databricks Data Engineer Professional"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates advanced production data engineering on Databricks: scalable Python/SQL pipelines, performance tuning, security, monitoring, CI/CD, and Delta Sharing.",
      questionPattern: {
        style: "case-study",
        mix: "75% production engineering & optimization scenarios, 25% architecture & security",
        description: "Advanced scenarios covering Change Data Feed, streaming watermarks, skew/spill tuning, secrets/compliance, Asset Bundles CI/CD, and Delta Sharing."
      },
      domains: [
        { name: "1. Developing Code for Data Processing using Python and SQL", weight: "22%", topics: ["Structured Streaming & Watermarks", "Change Data Feed (CDF)", "PySpark Optimization", "Modular Pipelines"] },
        { name: "2. Cost & Performance Optimisation", weight: "13%", topics: ["Photon & AQE", "Liquid Clustering & Partitioning", "Skew & Spill Mitigation", "Cluster Sizing"] },
        { name: "3. Data Transformation, Cleansing, and Quality", weight: "10%", topics: ["DLT Expectations", "Deduplication & SCD Type 2", "Schema Evolution"] },
        { name: "4. Monitoring and Alerting", weight: "10%", topics: ["System Tables", "Event Logs", "Job Telemetry & Alerts"] },
        { name: "5. Ensuring Data Security and Compliance", weight: "10%", topics: ["Unity Catalog Policies", "Secrets Management", "GDPR / PII Anonymization"] },
        { name: "6. Debugging and Deploying", weight: "10%", topics: ["Databricks Asset Bundles", "Unit & Integration Testing", "CI/CD Pipelines"] },
        { name: "7. Data Ingestion & Acquisition", weight: "7%", topics: ["Auto Loader Rescue Data", "Kafka & Event Hubs", "Lakehouse Federation"] },
        { name: "8. Data Governance", weight: "7%", topics: ["Data Lineage", "Audit Logs", "Catalog Isolation"] },
        { name: "9. Data Modelling", weight: "6%", topics: ["Dimensional Modeling", "Medallion Layer Design", "Merge Strategies"] },
        { name: "10. Data Sharing and Federation", weight: "5%", topics: ["Delta Sharing", "Lakehouse Federation", "External Locations"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Databricks Certified Machine Learning Associate": {
    slug: "databricks-ml-associate",
    examName: "Databricks Certified Machine Learning Associate",
    aliases: ["Databricks ML Associate", "Databricks Machine Learning Associate"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates foundational ML and MLOps workflows on Databricks using Feature Store, AutoML, MLflow, Spark ML, and Model Serving. (48 scored questions, 90 minutes).",
      questionPattern: {
        style: "scenario-based",
        mix: "65% applied ML workflow scenarios, 35% MLflow/Spark ML concepts",
        description: "Questions testing Databricks AutoML, Feature Engineering in Unity Catalog, MLflow experiment tracking, hyperparameter tuning with Hyperopt, and batch/real-time inference."
      },
      domains: [
        { name: "1. Databricks Machine Learning", weight: "38%", topics: ["ML Runtime", "Databricks AutoML", "Feature Store / Unity Catalog", "MLflow Tracking & Registry"] },
        { name: "2. Model Development", weight: "31%", topics: ["Spark MLlib Pipelines", "Cross-Validation & Hyperopt", "Distributed Training", "Evaluation Metrics"] },
        { name: "3. ML Workflows", weight: "19%", topics: ["Data Preprocessing & Imputation", "Feature Selection", "Reproducibility"] },
        { name: "4. Model Deployment", weight: "12%", topics: ["Batch Inference", "Model Serving Endpoints", "Streaming Inference"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Databricks Certified Machine Learning Professional": {
    slug: "databricks-ml-professional",
    examName: "Databricks Certified Machine Learning Professional",
    aliases: ["Databricks ML Professional", "Databricks Machine Learning Professional"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates enterprise-scale ML engineering, custom MLflow models, automated MLOps pipelines, drift monitoring, and deployment rollouts on Databricks. (59 scored questions, 120 minutes).",
      questionPattern: {
        style: "case-study",
        mix: "75% production MLOps & distributed ML scenarios, 25% architecture & deployment",
        description: "Advanced scenarios covering custom PyFunc MLflow models, Lakehouse Monitoring for drift, CI/CD for ML, canary/shadow deployments, and distributed training."
      },
      domains: [
        { name: "1. Model Development", weight: "44%", topics: ["Distributed Training (TorchDistributor, Ray)", "Custom MLflow PyFunc Models", "Advanced Feature Engineering", "Experimentation"] },
        { name: "2. MLOps", weight: "44%", topics: ["CI/CD Model Pipelines", "Unity Catalog Model Registry", "Lakehouse Monitoring & Drift Detection", "Automated Retraining"] },
        { name: "3. Model Deployment", weight: "12%", topics: ["Real-Time Model Serving", "A/B & Canary Rollouts", "Batch & Streaming Scoring"] }
      ]
    },
    notes: [],
    questions: []
  },

  // ── GOOGLE CLOUD (9) ──
  "Google Cloud Professional Cloud Architect": {
    slug: "gcp-cloud-architect",
    examName: "Google Cloud Professional Cloud Architect",
    aliases: ["GCP Cloud Architect"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates designing, developing, and managing robust, secure, scalable, and dynamic solutions on Google Cloud, including case-study architecture scenarios.",
      questionPattern: { style: "case-study", mix: "75% case-study & architecture scenarios, 25% security & operations", description: "Scenario and case-study questions testing GCP service selection, hybrid networking, compliance, and reliability." },
      domains: [
        { name: "1. Designing and planning a cloud solution architecture", weight: "~25%", topics: ["Business & Technical Requirements", "Compute & Storage Selection", "Network Topology", "Migration Planning"] },
        { name: "2. Managing and provisioning a cloud solution infrastructure", weight: "~17.5%", topics: ["VPC, Subnets & Load Balancing", "GKE & Compute Engine", "Terraform & IaC"] },
        { name: "3. Designing for security and compliance", weight: "~17.5%", topics: ["IAM & Org Policies", "KMS & CMEK", "VPC Service Controls", "Compliance (GDPR/HIPAA)"] },
        { name: "4. Analyzing and optimizing technical and business processes", weight: "~15%", topics: ["Cost Optimization", "Performance Tuning", "Troubleshooting"] },
        { name: "5. Managing implementation", weight: "~12.5%", topics: ["Cloud Build & CI/CD", "Rollout Strategies", "Testing"] },
        { name: "6. Ensuring solution and operations reliability", weight: "~12.5%", topics: ["Cloud Monitoring & Logging", "SLO/SLI & Error Budgets", "Disaster Recovery"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Google Cloud Associate Cloud Engineer": {
    slug: "gcp-ace",
    examName: "Google Cloud Associate Cloud Engineer",
    aliases: ["GCP Assoc. Engineer", "Google Cloud ACE"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates deploying applications, monitoring operations, and managing enterprise solutions using Google Cloud Console and gcloud CLI.",
      questionPattern: { style: "practical", mix: "60% practical gcloud/IAM/GKE scenarios, 40% conceptual", description: "Hands-on scenarios covering IAM roles, gcloud CLI commands, GKE workloads, VPC networking, and billing alerts." },
      domains: [
        { name: "1. Setting up a cloud solution environment", weight: "~20%", topics: ["Projects, Folders & Billing", "Cloud SDK & gcloud CLI", "Enabling APIs"] },
        { name: "2. Planning and implementing a cloud solution", weight: "~30%", topics: ["Compute Engine, GKE & Cloud Run", "Cloud Storage, Cloud SQL & BigQuery", "VPCs & Subnets"] },
        { name: "3. Ensuring the successful operation of a cloud solution", weight: "~25%", topics: ["Monitoring, Logging & Trace", "Autoscaling & Snapshots", "Patching & Updates"] },
        { name: "4. Configuring access and security", weight: "~25%", topics: ["IAM Roles & Service Accounts", "Audit Logs", "Least Privilege"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Google Cloud Professional Data Engineer": {
    slug: "gcp-pde",
    examName: "Google Cloud Professional Data Engineer",
    aliases: ["GCP Data Engineer"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates designing, building, operationalizing, securing, and monitoring data processing systems and ML pipelines on Google Cloud.",
      questionPattern: { style: "scenario-based", mix: "75% data architecture & pipeline scenarios, 25% BigQuery/ML/security", description: "Scenarios covering BigQuery, Dataflow, Pub/Sub, Dataproc, Cloud Composer, Vertex AI, and data governance." },
      domains: [
        { name: "1. Designing data processing systems", weight: "~22-24%", topics: ["Storage Selection (BigQuery, Bigtable, Spanner, GCS)", "Batch vs Streaming", "Schema Design"] },
        { name: "2. Building and operationalizing data processing systems", weight: "~35-37%", topics: ["Dataflow & Apache Beam", "Pub/Sub", "Dataproc & Cloud Composer", "BigQuery Partitioning & Clustering"] },
        { name: "3. Operationalizing machine learning models", weight: "~22-24%", topics: ["BigQuery ML", "Vertex AI Pipelines & Feature Store", "Pre-trained AI APIs"] },
        { name: "4. Ensuring solution quality, security, and compliance", weight: "~17-19%", topics: ["Dataplex & Data Catalog", "DLP & PII Masking", "IAM & CMEK", "Pipeline Monitoring"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Google Cloud Professional Machine Learning Engineer": {
    slug: "gcp-ml-engineer",
    examName: "Google Cloud Professional Machine Learning Engineer",
    aliases: ["GCP ML Engineer"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates framing ML problems, preparing data, developing models, orchestrating Vertex AI pipelines, and monitoring ML systems in production.",
      questionPattern: { style: "scenario-based", mix: "75% ML/MLOps engineering scenarios, 25% modeling & GenAI concepts", description: "Scenarios on Vertex AI Training/Endpoints, Feature Store, Kubeflow Pipelines, BigQuery ML, and model drift monitoring." },
      domains: [
        { name: "1. Architecting ML solutions", weight: "~25%", topics: ["Problem Framing", "Vertex AI vs BigQuery ML vs APIs", "GenAI & Foundation Models"] },
        { name: "2. Preparing data and data pipelines", weight: "~25%", topics: ["Dataflow & Dataproc", "Vertex AI Feature Store", "Data Validation & Splitting"] },
        { name: "3. Developing ML models", weight: "~25%", topics: ["Custom Training & Distributed GPU/TPU", "Hyperparameter Tuning", "Model Evaluation"] },
        { name: "4. Automating and orchestrating ML pipelines", weight: "~15%", topics: ["Vertex AI Pipelines", "CI/CD for ML", "Model Registry"] },
        { name: "5. Monitoring, optimizing, and maintaining ML solutions", weight: "~10%", topics: ["Vertex AI Model Monitoring", "Skew & Drift Detection", "Serving Latency & Cost"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Google Cloud Professional Security Engineer": {
    slug: "gcp-security",
    examName: "Google Cloud Professional Security Engineer",
    aliases: ["GCP Security"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates configuring access, securing networks, protecting data, managing security operations, and ensuring compliance on Google Cloud.",
      questionPattern: { style: "scenario-based", mix: "75% security architecture & incident scenarios, 25% IAM/KMS/compliance", description: "Scenarios on Org Policies, VPC Service Controls, Cloud Armor, KMS, Security Command Center, and BeyondCorp." },
      domains: [
        { name: "1. Configuring access within a cloud solution environment", weight: "~20%", topics: ["Cloud Identity & IAM", "Organization Policies", "Workload Identity Federation"] },
        { name: "2. Configuring network security", weight: "~20%", topics: ["VPC Firewalls & Cloud Armor", "VPC Service Controls", "Private Google Access"] },
        { name: "3. Ensuring data protection", weight: "~20%", topics: ["Cloud KMS & CMEK/CSEK", "Sensitive Data Protection (DLP)", "Secret Manager"] },
        { name: "4. Managing operations within a cloud solution environment", weight: "~20%", topics: ["Security Command Center", "Cloud Audit Logs", "Binary Authorization"] },
        { name: "5. Ensuring compliance", weight: "~20%", topics: ["Assured Workloads", "Data Residency", "Regulatory Frameworks"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Google Cloud Professional DevOps Engineer": {
    slug: "gcp-devops",
    examName: "Google Cloud Professional DevOps Engineer",
    aliases: ["GCP DevOps"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates applying SRE principles, optimizing service performance, automating CI/CD, and managing monitoring and incident response on Google Cloud.",
      questionPattern: { style: "scenario-based", mix: "70% SRE & CI/CD scenarios, 30% monitoring & GKE operations", description: "Scenarios covering SLIs/SLOs, error budgets, Cloud Build, Cloud Deploy, GKE rollouts, and Cloud Operations." },
      domains: [
        { name: "1. Applying SRE principles to a service", weight: "~25%", topics: ["SLIs, SLOs & Error Budgets", "Blameless Postmortems", "Toil Reduction"] },
        { name: "2. Optimizing service performance", weight: "~20%", topics: ["Autoscaling & Load Balancing", "Cost & Resource Profiling", "Latency Optimization"] },
        { name: "3. Managing service provisioning and deployment", weight: "~20%", topics: ["Cloud Build & Artifact Registry", "Cloud Deploy", "Canary & Blue/Green Rollouts"] },
        { name: "4. Managing change", weight: "~15%", topics: ["Terraform & Infrastructure as Code", "Feature Flags", "Release Engineering"] },
        { name: "5. Monitoring and logging", weight: "~20%", topics: ["Cloud Monitoring & Alerting", "Cloud Logging & Log Sinks", "Cloud Trace & Profiler"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Google Cloud Professional Network Engineer": {
    slug: "gcp-network",
    examName: "Google Cloud Professional Network Engineer",
    aliases: ["GCP Network"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates designing, implementing, securing, and troubleshooting hybrid and cloud-native networks on Google Cloud.",
      questionPattern: { style: "scenario-based", mix: "75% hybrid & VPC networking scenarios, 25% routing & security concepts", description: "Scenarios on Shared VPC, Cloud Interconnect, Cloud VPN, BGP routing, Load Balancing, Cloud DNS, and Private Service Connect." },
      domains: [
        { name: "1. Designing, planning, and prototyping a GCP network", weight: "~30%", topics: ["Shared VPC & VPC Peering", "IP Addressing & CIDR Planning", "Cloud Load Balancing"] },
        { name: "2. Implementing a GCP network infrastructure", weight: "~30%", topics: ["Cloud Interconnect & Cloud VPN", "Cloud Router & BGP", "GKE Networking"] },
        { name: "3. Configuring network services", weight: "~20%", topics: ["Cloud DNS & Cloud NAT", "Private Service Connect", "Cloud Armor & Firewalls"] },
        { name: "4. Monitoring and managing network operations", weight: "~20%", topics: ["Network Intelligence Center", "VPC Flow Logs", "Packet Mirroring & Connectivity Tests"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Google Workspace Administrator": {
    slug: "google-workspace-admin",
    examName: "Google Workspace Administrator",
    aliases: ["Google Workspace Admin"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates managing Google Workspace users, organizational units, security, mail routing, endpoints, and collaboration services.",
      questionPattern: { style: "scenario-based", mix: "70% admin console & policy scenarios, 30% DNS/mail/security concepts", description: "Questions on Admin Console, OUs, SSO/2SV, Gmail SPF/DKIM/DMARC routing, Drive DLP, and endpoint management." },
      domains: [
        { name: "1. User, Group, and Resource Management", weight: "25%", topics: ["Organizational Units & Groups", "Directory Sync", "Licensing & Provisioning"] },
        { name: "2. Access, Authentication, and Security", weight: "25%", topics: ["2-Step Verification & SSO", "Context-Aware Access", "Security Investigation Tool"] },
        { name: "3. Mail Routing and Compliance", weight: "25%", topics: ["SPF, DKIM & DMARC", "Content Compliance & Routing Rules", "Google Vault"] },
        { name: "4. Collaboration and Endpoint Management", weight: "25%", topics: ["Drive Sharing & DLP", "Meet & Chat Policies", "Mobile & Chrome Management"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Google Cloud Certified Generative AI Leader": {
    slug: "gcp-genai-leader",
    examName: "Google Cloud Certified Generative AI Leader",
    aliases: ["GCP GenAI Leader"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Foundational certification for leaders and practitioners covering Gemini capabilities, enterprise GenAI use cases, Vertex AI ecosystem, and responsible AI.",
      questionPattern: { style: "theoretical", mix: "70% conceptual & business value questions, 30% scenario-based use cases", description: "Conceptual questions on foundation models, Gemini, NotebookLM, Vertex AI, RAG concepts, and Responsible AI governance." },
      domains: [
        { name: "1. Fundamentals of Generative AI", weight: "25%", topics: ["LLMs & Foundation Models", "Multimodality & Prompting", "Grounding & RAG"] },
        { name: "2. Google Cloud GenAI Ecosystem", weight: "30%", topics: ["Gemini Models", "Vertex AI Studio & Agent Builder", "Google Workspace Gemini"] },
        { name: "3. Business Value & Use Cases", weight: "25%", topics: ["Identifying High-ROI Use Cases", "Build vs Buy", "Adoption & Change Management"] },
        { name: "4. Responsible AI & Governance", weight: "20%", topics: ["Data Privacy & IP", "Bias & Hallucination Mitigation", "AI Governance"] }
      ]
    },
    notes: [],
    questions: []
  },

  // ── AWS (9) ──
  "AWS Solutions Architect Associate SAA-C03": {
    slug: "aws-saa-c03",
    examName: "AWS Solutions Architect Associate SAA-C03",
    aliases: ["AWS SAA-C03", "SAA-C03"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates designing secure, resilient, high-performing, and cost-optimized architectures on AWS. (65 questions, 130 minutes).",
      questionPattern: { style: "scenario-based", mix: "85% real-world architecture scenarios, 15% service limits & trade-offs", description: "Scenario stems asking for the most secure, resilient, performant, or cost-effective AWS architecture." },
      domains: [
        { name: "1. Design Secure Architectures", weight: "30%", topics: ["IAM, STS & Organizations", "VPC Security, KMS & Secrets Manager", "WAF, Shield & GuardDuty"] },
        { name: "2. Design Resilient Architectures", weight: "26%", topics: ["Multi-AZ & Multi-Region", "SQS, SNS & EventBridge Decoupling", "Auto Scaling & Route 53"] },
        { name: "3. Design High-Performing Architectures", weight: "24%", topics: ["EC2, Lambda & Containers", "S3, EBS, EFS & FSx", "RDS, DynamoDB & ElastiCache"] },
        { name: "4. Design Cost-Optimized Architectures", weight: "20%", topics: ["Savings Plans & Spot Instances", "S3 Lifecycle & Intelligent-Tiering", "Data Transfer Optimization"] }
      ]
    },
    notes: [],
    questions: []
  },
  "AWS Developer Associate DVA-C02": {
    slug: "aws-dva-c02",
    examName: "AWS Developer Associate DVA-C02",
    aliases: ["AWS Developer", "DVA-C02"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates developing, deploying, securing, and debugging cloud-native applications on AWS.",
      questionPattern: { style: "scenario-based", mix: "75% serverless/SDK/CI-CD scenarios, 25% API & debugging concepts", description: "Scenarios on Lambda, API Gateway, DynamoDB, Cognito, CodePipeline, SAM, and X-Ray debugging." },
      domains: [
        { name: "1. Development with AWS Services", weight: "32%", topics: ["Lambda & Event Sources", "API Gateway", "DynamoDB & GSI/LSI", "SQS, SNS & Step Functions"] },
        { name: "2. Security", weight: "26%", topics: ["IAM Roles & Policies", "Cognito Authentication", "KMS & Secrets Manager"] },
        { name: "3. Deployment", weight: "24%", topics: ["CodeBuild, CodeDeploy & CodePipeline", "AWS SAM & CloudFormation", "Canary & Blue/Green"] },
        { name: "4. Troubleshooting and Optimization", weight: "18%", topics: ["AWS X-Ray & CloudWatch Logs", "Lambda Performance & Cold Starts", "API Caching"] }
      ]
    },
    notes: [],
    questions: []
  },
  "AWS SysOps Administrator Associate": {
    slug: "aws-soa-c02",
    examName: "AWS SysOps Administrator Associate",
    aliases: ["AWS SysOps", "SOA-C02", "SOA-C03"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates deploying, managing, monitoring, securing, and automating workloads on AWS.",
      questionPattern: { style: "scenario-based", mix: "75% operational & troubleshooting scenarios, 25% networking & automation", description: "Scenarios on CloudWatch, Systems Manager, CloudFormation, Backup, Route 53, and VPC troubleshooting." },
      domains: [
        { name: "1. Monitoring, Logging, and Remediation", weight: "20%", topics: ["CloudWatch Metrics, Alarms & Logs", "EventBridge Remediation", "AWS Config"] },
        { name: "2. Reliability and Business Continuity", weight: "16%", topics: ["Auto Scaling & ELB", "AWS Backup & Snapshots", "RDS Multi-AZ & Read Replicas"] },
        { name: "3. Deployment, Provisioning, and Automation", weight: "18%", topics: ["CloudFormation StackSets", "Systems Manager (SSM)", "Patch Manager"] },
        { name: "4. Security and Compliance", weight: "20%", topics: ["IAM & SCPs", "KMS & S3 Encryption", "GuardDuty & Inspector"] },
        { name: "5. Networking and Content Delivery", weight: "26%", topics: ["VPC Routing, NAT & Transit Gateway", "Route 53", "CloudFront"] }
      ]
    },
    notes: [],
    questions: []
  },
  "AWS Solutions Architect Professional": {
    slug: "aws-sap-c02",
    examName: "AWS Solutions Architect Professional",
    aliases: ["AWS SA Pro", "SAP-C02", "SAP-C03"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates advanced enterprise-scale multi-account architecture, migration, and workload modernization on AWS.",
      questionPattern: { style: "case-study", mix: "90% complex multi-constraint enterprise scenarios, 10% migration & governance", description: "Long-form enterprise scenarios covering AWS Organizations, Control Tower, Direct Connect, hybrid DNS, and large-scale migrations." },
      domains: [
        { name: "1. Design Solutions for Organizational Complexity", weight: "26%", topics: ["AWS Organizations & Control Tower", "Hybrid Networking & Direct Connect", "Multi-Account IAM & SSO"] },
        { name: "2. Design for New Solutions", weight: "29%", topics: ["Serverless & Event-Driven Scale", "Disaster Recovery (RTO/RPO)", "Global Data Architectures"] },
        { name: "3. Continuous Improvement for Existing Solutions", weight: "25%", topics: ["Cost & Performance Modernization", "Reliability Engineering", "Security Automation"] },
        { name: "4. Accelerate Workload Migration and Modernization", weight: "20%", topics: ["7 Rs Migration Strategy", "AWS DMS & Application Migration Service", "Containerization"] }
      ]
    },
    notes: [],
    questions: []
  },
  "AWS Cloud Practitioner CLF-C02": {
    slug: "aws-clf-c02",
    examName: "AWS Cloud Practitioner CLF-C02",
    aliases: ["AWS Cloud Practitioner", "CLF-C02"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Foundational certification validating overall understanding of AWS Cloud concepts, core services, security, and pricing.",
      questionPattern: { style: "theoretical", mix: "75% conceptual & service identification, 25% simple use-case scenarios", description: "Direct questions on AWS Shared Responsibility Model, core services, Well-Architected Framework, and billing/support plans." },
      domains: [
        { name: "1. Cloud Concepts", weight: "24%", topics: ["Cloud Value Proposition", "AWS Well-Architected Framework", "Cloud Adoption Framework"] },
        { name: "2. Security and Compliance", weight: "30%", topics: ["Shared Responsibility Model", "IAM Basics", "Shield, WAF, Inspector & Artifact"] },
        { name: "3. Cloud Technology and Services", weight: "34%", topics: ["EC2, Lambda, S3, EBS, RDS & DynamoDB", "VPC & Route 53", "Global Infrastructure"] },
        { name: "4. Billing, Pricing, and Support", weight: "12%", topics: ["Pricing Models & Savings Plans", "AWS Budgets & Cost Explorer", "Support Plans"] }
      ]
    },
    notes: [],
    questions: []
  },
  "AWS Certified AI Practitioner (AIF-C01)": {
    slug: "aws-aif-c01",
    examName: "AWS Certified AI Practitioner (AIF-C01)",
    aliases: ["AWS AI Practitioner", "AIF-C01"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Foundational certification covering AI/ML concepts, Generative AI, Amazon Bedrock, foundation model adaptation, and responsible AI.",
      questionPattern: { style: "mixed", mix: "55% conceptual AI/GenAI questions, 45% applied AWS Bedrock/SageMaker scenarios", description: "Questions on ML types, transformers/tokens, Amazon Bedrock Knowledge Bases & Agents, prompt engineering, and Responsible AI." },
      domains: [
        { name: "1. Fundamentals of AI and ML", weight: "20%", topics: ["Supervised, Unsupervised & RL", "ML Lifecycle", "SageMaker & AI Services"] },
        { name: "2. Fundamentals of GenAI", weight: "24%", topics: ["Foundation Models & LLMs", "Tokens, Embeddings & Attention", "Capabilities & Limitations"] },
        { name: "3. Applications of Foundation Models", weight: "28%", topics: ["Amazon Bedrock", "Prompt Engineering", "RAG & Fine-Tuning", "Model Evaluation"] },
        { name: "4. Guidelines for Responsible AI", weight: "14%", topics: ["Bias, Fairness & Explainability", "Bedrock Guardrails", "Human-in-the-Loop"] },
        { name: "5. Security, Compliance, and Governance for AI Solutions", weight: "14%", topics: ["Data Privacy & IAM for Bedrock", "Prompt Injection Defense", "Model Governance"] }
      ]
    },
    notes: [],
    questions: []
  },
  "AWS Certified Machine Learning Engineer Associate (MLA-C02)": {
    slug: "aws-mla-c02",
    examName: "AWS Certified Machine Learning Engineer Associate (MLA-C02)",
    aliases: ["AWS ML Engineer Assoc.", "MLA-C02"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates building, deploying, orchestrating, monitoring, and securing ML and foundation model workflows on AWS.",
      questionPattern: { style: "scenario-based", mix: "80% SageMaker/Bedrock engineering scenarios, 20% ML optimization", description: "Scenarios covering SageMaker Pipelines, Feature Store, distributed training, endpoint autoscaling, and Model Monitor." },
      domains: [
        { name: "1. Data Preparation for ML and AI", weight: "28%", topics: ["Glue, EMR & Data Wrangler", "SageMaker Feature Store", "Data Quality & Transformation"] },
        { name: "2. ML Model and Foundation Model (FM) Development", weight: "24%", topics: ["SageMaker Training & Tuning", "FM Fine-Tuning & PEFT", "Evaluation Metrics"] },
        { name: "3. Deployment and Orchestration of ML and AI Workflows", weight: "24%", topics: ["SageMaker Endpoints (Real-time, Async, Serverless)", "SageMaker Pipelines", "CI/CD"] },
        { name: "4. Operating, Monitoring, and Securing ML and AI Solutions", weight: "24%", topics: ["SageMaker Model Monitor & Clarify", "Drift Detection", "VPC, KMS & IAM"] }
      ]
    },
    notes: [],
    questions: []
  },
  "AWS Certified Generative AI Developer Professional (AIP-C01)": {
    slug: "aws-aip-c01",
    examName: "AWS Certified Generative AI Developer Professional (AIP-C01)",
    aliases: ["AWS GenAI Dev Pro", "AIP-C01"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Professional-level certification for building production-grade GenAI applications, RAG pipelines, and agentic systems on Amazon Bedrock.",
      questionPattern: { style: "case-study", mix: "85% production GenAI architecture & implementation scenarios, 15% safety & testing", description: "Senior scenarios on Bedrock Agents, Knowledge Bases, vector stores (OpenSearch/Aurora pgvector), Guardrails, latency/cost tuning, and LLM evals." },
      domains: [
        { name: "1. Foundation Model Integration, Data Management, and Compliance", weight: "31%", topics: ["Vector Databases & Chunking", "Bedrock Knowledge Bases", "Model Selection & Routing"] },
        { name: "2. Implementation and Integration", weight: "26%", topics: ["Bedrock Agents & Action Groups", "Streaming & Tool Calling", "Prompt Flows"] },
        { name: "3. AI Safety, Security, and Governance", weight: "20%", topics: ["Bedrock Guardrails", "PII Redaction & Prompt Injection", "IAM & VPC Endpoints"] },
        { name: "4. Operational Efficiency and Optimization for GenAI Applications", weight: "12%", topics: ["Provisioned Throughput", "Prompt Caching & Token Cost", "Latency Optimization"] },
        { name: "5. Testing, Validation, and Troubleshooting", weight: "11%", topics: ["Automated LLM Evaluation", "Tracing & Hallucination Debugging", "Regression Suites"] }
      ]
    },
    notes: [],
    questions: []
  },
  "AWS Certified AI Business Strategist (AIB-C01)": {
    slug: "aws-aib-c01",
    examName: "AWS Certified AI Business Strategist (AIB-C01)",
    aliases: ["AWS AI Strategist", "AIB-C01"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates leading enterprise AI strategy, ROI framing, governance, and organizational transformation using AWS AI services.",
      questionPattern: { style: "scenario-based", mix: "75% business strategy & leadership scenarios, 25% AI literacy & governance", description: "Leadership scenarios evaluating AI use-case prioritization, ROI/TCO, responsible AI policies, and change management." },
      domains: [
        { name: "1. AI Fundamentals and Literacy", weight: "24%", topics: ["ML vs GenAI vs Agentic AI", "Capabilities & Risks", "AWS AI Portfolio"] },
        { name: "2. AI Strategy and Business Value Creation", weight: "28%", topics: ["Use Case Prioritization", "ROI, TCO & Build vs Buy", "Success KPIs"] },
        { name: "3. AI Governance and Responsible AI Leadership", weight: "24%", topics: ["Enterprise AI Policy", "Risk, Compliance & IP", "Transparency & Fairness"] },
        { name: "4. Business Readiness, Leadership, and AI Transformation", weight: "24%", topics: ["Operating Models", "Workforce Upskilling", "Change Management"] }
      ]
    },
    notes: [],
    questions: []
  },

  // ── MICROSOFT AZURE (6) ──
  "Microsoft Azure AZ-900 Fundamentals": {
    slug: "azure-az-900",
    examName: "Microsoft Azure AZ-900 Fundamentals",
    aliases: ["Azure AZ-900", "AZ-900"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Foundational certification covering cloud concepts, core Azure architecture and services, and Azure management and governance. (Passing score: 700/1000).",
      questionPattern: { style: "theoretical", mix: "80% conceptual & service identification, 20% simple scenarios", description: "Direct questions on IaaS/PaaS/SaaS, Azure regions/AZs, compute/networking/storage services, Entra ID, and Cost Management." },
      domains: [
        { name: "1. Describe cloud concepts", weight: "25-30%", topics: ["Shared Responsibility", "Cloud Models (Public/Private/Hybrid)", "IaaS, PaaS & SaaS"] },
        { name: "2. Describe Azure architecture and services", weight: "35-40%", topics: ["Regions, Availability Zones & Subscriptions", "VMs, Containers, App Service & Functions", "VNets, Storage & Databases"] },
        { name: "3. Describe Azure management and governance", weight: "30-35%", topics: ["Cost Management & Pricing Calculator", "Azure Policy & RBAC", "Azure Monitor & Arc"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Microsoft Azure AZ-104 Administrator": {
    slug: "azure-az-104",
    examName: "Microsoft Azure AZ-104 Administrator",
    aliases: ["Azure AZ-104", "AZ-104"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates implementing, managing, and monitoring an organization's Microsoft Azure environment including identity, governance, storage, compute, and networking.",
      questionPattern: { style: "scenario-based", mix: "75% practical Azure admin & CLI/ARM scenarios, 25% RBAC & networking rules", description: "Scenarios covering Entra ID RBAC, Storage redundancy & SAS, VM Scale Sets & Containers, VNet peering/NSGs, and Azure Monitor." },
      domains: [
        { name: "1. Manage Azure identities and governance", weight: "20-25%", topics: ["Microsoft Entra ID", "RBAC & Custom Roles", "Azure Policy & Subscriptions"] },
        { name: "2. Implement and manage storage", weight: "15-20%", topics: ["Storage Accounts & Redundancy", "Blob Lifecycle & SAS Tokens", "Azure Files"] },
        { name: "3. Deploy and manage Azure compute resources", weight: "20-25%", topics: ["ARM/Bicep Templates", "VMs & Scale Sets", "App Service & Container Apps/AKS"] },
        { name: "4. Implement and manage virtual networking", weight: "15-20%", topics: ["VNets, Subnets & Peering", "NSGs, Azure Firewall & Bastion", "Load Balancer & App Gateway"] },
        { name: "5. Monitor and maintain Azure resources", weight: "10-15%", topics: ["Azure Monitor & Log Analytics", "Alerts & Action Groups", "Azure Backup & Site Recovery"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Microsoft Azure AI Fundamentals (AI-901)": {
    slug: "azure-ai-901",
    examName: "Microsoft Azure AI Fundamentals (AI-901)",
    aliases: ["Azure AI-901", "AI-901", "AI-900"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Foundational certification validating AI and ML concepts, computer vision, NLP, and generative AI workloads on Microsoft Azure. (Passing score: 700/1000).",
      questionPattern: { style: "theoretical", mix: "75% conceptual AI/ML & Azure service matching, 25% scenario-based", description: "Questions matching business problems to Azure AI services (Vision, Language, Speech, Document Intelligence, Azure OpenAI) and Responsible AI principles." },
      domains: [
        { name: "1. AI Workloads & Responsible AI", weight: "20%", topics: ["Common AI Workloads", "Microsoft Responsible AI Principles", "Fairness, Privacy & Transparency"] },
        { name: "2. Machine Learning Principles on Azure", weight: "20%", topics: ["Regression, Classification & Clustering", "Azure ML Studio & Automated ML"] },
        { name: "3. Computer Vision & Document Intelligence", weight: "20%", topics: ["Azure AI Vision", "OCR & Face Detection", "Azure AI Document Intelligence"] },
        { name: "4. Natural Language Processing (NLP)", weight: "20%", topics: ["Azure AI Language", "Sentiment, NER & Key Phrase Extraction", "Azure AI Speech & Translator"] },
        { name: "5. Generative AI on Azure", weight: "20%", topics: ["Azure OpenAI Service", "Microsoft Foundry", "Prompting & Content Safety"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Microsoft Azure AI Apps and Agents Developer Associate (AI-103)": {
    slug: "azure-ai-103",
    examName: "Microsoft Azure AI Apps and Agents Developer Associate (AI-103)",
    aliases: ["Azure AI-103 Agents", "AI-103"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates building generative AI, agentic systems, vision, NLP, and information extraction solutions using Microsoft Foundry and Azure AI services.",
      questionPattern: { style: "scenario-based", mix: "75% Azure AI SDK/REST & agentic scenarios, 25% security & model concepts", description: "Developer scenarios covering Microsoft Foundry, Agent Service, RAG with Azure AI Search, Content Safety, Vision, and Document Intelligence." },
      domains: [
        { name: "1. Plan and manage an Azure AI solution", weight: "25-30%", topics: ["Microsoft Foundry Hubs & Projects", "Authentication, Keys & Managed Identity", "Content Safety & Monitoring"] },
        { name: "2. Implement generative AI and agentic solutions", weight: "30-35%", topics: ["Azure OpenAI & Model Catalog", "Azure AI Agent Service & Tools", "RAG with Azure AI Search"] },
        { name: "3. Implement computer vision solutions", weight: "10-15%", topics: ["Image Analysis & Custom Vision", "Video Indexer"] },
        { name: "4. Implement text analysis solutions", weight: "10-15%", topics: ["Custom Text Classification & NER", "Question Answering & Speech"] },
        { name: "5. Implement information extraction solutions", weight: "10-15%", topics: ["Azure AI Document Intelligence", "Custom Extraction Models", "Content Understanding"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Microsoft Azure AI Cloud Developer Associate (AI-200)": {
    slug: "azure-ai-200",
    examName: "Microsoft Azure AI Cloud Developer Associate (AI-200)",
    aliases: ["Azure AI-200", "AI-200"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates backend cloud developers building containerized AI apps, vector data integrations, and secure telemetry-enabled services on Azure.",
      questionPattern: { style: "practical", mix: "70% cloud backend & container/SDK scenarios, 30% security & data plumbing", description: "Scenarios covering Azure Container Apps/AKS, Cosmos DB & Azure AI Search vector storage, Key Vault, and Application Insights." },
      domains: [
        { name: "1. Develop containerized solutions on Azure", weight: "20-25%", topics: ["Azure Container Registry", "Azure Container Apps", "AKS Workloads"] },
        { name: "2. Develop AI solutions by using Azure data management services", weight: "30-35%", topics: ["Cosmos DB Vector Search", "Azure AI Search", "Blob Storage & Caching"] },
        { name: "3. Connect to and consume Azure services", weight: "20-25%", topics: ["Service Bus & Event Grid", "API Management", "Managed Identities"] },
        { name: "4. Secure, monitor, and troubleshoot Azure solutions", weight: "20-25%", topics: ["Key Vault", "Application Insights & OpenTelemetry", "Diagnostics"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Microsoft Azure MLOps / GenAIOps Solution Expert (AI-300)": {
    slug: "azure-ai-300",
    examName: "Microsoft Azure MLOps / GenAIOps Solution Expert (AI-300)",
    aliases: ["Azure AI-300 Expert", "AI-300"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Expert-level certification for operationalizing ML models and GenAI workflows (MLOps/GenAIOps), quality assurance, and performance optimization on Azure.",
      questionPattern: { style: "case-study", mix: "80% enterprise MLOps & GenAIOps scenarios, 20% observability & optimization", description: "Expert scenarios on Azure ML Pipelines, Prompt Flow / Foundry evals, automated CI/CD gates, drift detection, and cost/latency tuning." },
      domains: [
        { name: "1. Implement machine learning model lifecycle and operations", weight: "25-30%", topics: ["Azure ML Registries & Environments", "Automated Retraining", "Model Versioning"] },
        { name: "2. Design and implement a GenAIOps infrastructure", weight: "20-25%", topics: ["Prompt & Model Versioning", "CI/CD for GenAI Apps", "Evaluation Pipelines"] },
        { name: "3. Design and implement an MLOps infrastructure", weight: "15-20%", topics: ["GitHub Actions / Azure DevOps for ML", "Compute Governance", "IaC"] },
        { name: "4. Implement generative AI quality assurance and observability", weight: "10-15%", topics: ["Groundedness, Relevance & Safety Evals", "Tracing & Telemetry", "Drift Monitoring"] },
        { name: "5. Optimize generative AI systems and model performance", weight: "10-15%", topics: ["Quantization & Caching", "PTU vs Pay-as-you-go", "Throughput & Latency"] }
      ]
    },
    notes: [],
    questions: []
  },

  // ── NVIDIA NCP-AIO (1) ──
  "NVIDIA-Certified Professional: AI Infrastructure & Operations (NCP-AIO)": {
    slug: "nvidia-ncp-aio",
    examName: "NVIDIA-Certified Professional: AI Infrastructure & Operations (NCP-AIO)",
    aliases: ["NVIDIA NCP-AIO", "NCP-AIO"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates deploying, administering, orchestrating, and troubleshooting enterprise GPU AI clusters using Base Command Manager, Slurm, Kubernetes, and DCGM.",
      questionPattern: { style: "practical", mix: "70% GPU cluster operations & CLI troubleshooting scenarios, 30% architecture", description: "Operational scenarios on BCM installation, Slurm & Kubernetes GPU scheduling, MIG partitioning, nvidia-smi/DCGM, and NVLink/Magnum IO debugging." },
      domains: [
        { name: "1. Install and Deploy", weight: "31-32%", topics: ["Base Command Manager (BCM)", "GPU Architecture & Networking", "Cluster Deployment"] },
        { name: "2. Administration", weight: "23-28%", topics: ["Slurm Cluster Management", "MIG Configuration", "Run:ai & Fleet Command"] },
        { name: "3. Workload Management", weight: "20-23%", topics: ["Kubernetes GPU Operator", "Resource Allocation", "nvidia-smi, DCGM & NVSM"] },
        { name: "4. Troubleshooting and Optimization", weight: "12-23%", topics: ["Fabric Manager & NVLink/NVSwitch", "Magnum IO & RDMA", "Storage & Container Debugging"] }
      ]
    },
    notes: [],
    questions: []
  },

  // ── SNOWFLAKE / DBT / KUBERNETES (4) ──
  "Snowflake SnowPro Core": {
    slug: "snowflake-snowpro-core",
    examName: "Snowflake SnowPro Core",
    aliases: ["SnowPro Core", "COF-C03"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates core knowledge of Snowflake AI Data Cloud architecture, virtual warehouses, governance, data loading/unloading, and secure data sharing. (COF-C03).",
      questionPattern: { style: "theoretical", mix: "60% conceptual & architecture rules, 40% SQL/warehouse scenarios", description: "Questions on 3-layer architecture, micro-partitions, Time Travel/Fail-safe, RBAC, Snowpipe, caching layers, and Secure Data Sharing." },
      domains: [
        { name: "1. Snowflake AI Data Cloud Features and Architecture", weight: "31%", topics: ["3-Layer Architecture", "Micro-Partitions & Clustering", "Cortex AI, Iceberg & Dynamic Tables"] },
        { name: "2. Performance Optimization, Querying, and Transformation", weight: "21%", topics: ["Virtual Warehouses & Scaling", "Result/Metadata/Warehouse Caching", "Semi-Structured Data (VARIANT)"] },
        { name: "3. Account Management and Data Governance", weight: "20%", topics: ["RBAC & Network Policies", "Dynamic Data Masking", "Time Travel, Fail-Safe & Cloning"] },
        { name: "4. Data Loading, Unloading, and Connectivity", weight: "18%", topics: ["Internal & External Stages", "COPY INTO & Snowpipe", "Connectors & SnowSQL"] },
        { name: "5. Data Collaboration", weight: "10%", topics: ["Secure Data Sharing", "Snowflake Marketplace", "Reader Accounts & Clean Rooms"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Snowflake SnowPro Advanced Data Engineer": {
    slug: "snowflake-snowpro-de",
    examName: "Snowflake SnowPro Advanced Data Engineer",
    aliases: ["SnowPro Data Engineer", "DEA-C02"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates advanced data engineering on Snowflake including streaming ingestion, Snowpark, task graphs, performance tuning, and security. (DEA-C02).",
      questionPattern: { style: "scenario-based", mix: "75% hands-on pipeline & optimization scenarios, 25% storage/security rules", description: "Scenarios covering Snowpipe Streaming, Streams & Tasks, Dynamic Tables, Snowpark, Search Optimization, and Row Access Policies." },
      domains: [
        { name: "1. Data Movement", weight: "25-30%", topics: ["Snowpipe & Snowpipe Streaming", "Kafka Connector & Replication", "External Tables"] },
        { name: "2. Data Transformation", weight: "25-30%", topics: ["Streams, Tasks & Dynamic Tables", "Snowpark & Stored Procedures", "JSON/Parquet Processing"] },
        { name: "3. Performance Optimization", weight: "20-25%", topics: ["Clustering Keys", "Materialized Views & Search Optimization", "Query Profile Tuning"] },
        { name: "4. Storage and Data Protection", weight: "10-15%", topics: ["Zero-Copy Cloning", "Time Travel & Fail-Safe", "Permanent/Transient/Temp Tables"] },
        { name: "5. Security", weight: "10-15%", topics: ["Secure Views & Row Access Policies", "Data Masking", "Storage & API Integrations"] }
      ]
    },
    notes: [],
    questions: []
  },
  "dbt Certified Analytics Engineer": {
    slug: "dbt-analytics-engineer",
    examName: "dbt Certified Analytics Engineer",
    aliases: ["dbt Analytics Eng."],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "Validates building, testing, documenting, governing, and deploying modular analytics engineering projects with dbt.",
      questionPattern: { style: "practical", mix: "70% practical dbt/Jinja/YAML/CLI scenarios, 30% modeling & governance concepts", description: "Scenarios covering incremental models, Jinja/macros, schema/unit tests, sources/packages, slim CI (--state/defer), and model contracts." },
      domains: [
        { name: "1. Developing and Optimizing dbt Models", weight: "Core", topics: ["Materializations (View, Table, Incremental, Ephemeral)", "Jinja & Macros", "ref() & Modularity"] },
        { name: "2. Managing dbt Model Governance", weight: "Core", topics: ["Model Contracts & Constraints", "Model Versions & Access", "Documentation"] },
        { name: "3. Debugging Data Modeling Errors", weight: "Core", topics: ["Compilation vs Runtime Errors", "DAG & Dependency Cycles", "SQL Debugging"] },
        { name: "4. Troubleshooting and Optimizing dbt Pipelines", weight: "Core", topics: ["Incremental Strategies", "Hooks & Threads", "Warehouse Pushdown"] },
        { name: "5. Implementing dbt Tests", weight: "Core", topics: ["Generic & Singular Data Tests", "Unit Tests", "Severity & Store Failures"] },
        { name: "6. Implementing and Maintaining External Dependencies", weight: "Core", topics: ["Sources & Source Freshness", "Packages & Exposures", "Seeds & Snapshots"] },
        { name: "7. Leveraging dbt State", weight: "Core", topics: ["Slim CI/CD", "--state & --defer Flags", "Node Selection Syntax"] }
      ]
    },
    notes: [],
    questions: []
  },
  "Certified Kubernetes Administrator CKA": {
    slug: "cncf-cka",
    examName: "Certified Kubernetes Administrator CKA",
    aliases: ["CKA"],
    curriculum: {
      updatedAt: 1796298300000,
      overview: "CNCF performance-based certification validating Kubernetes cluster administration, networking, storage, scheduling, and troubleshooting.",
      questionPattern: { style: "practical", mix: "85% kubectl/cluster troubleshooting & configuration scenarios, 15% architecture", description: "Hands-on CLI scenarios covering kubeadm upgrades, etcd backup/restore, RBAC, NetworkPolicies, Ingress/Gateway, PVCs, and pod/node debugging." },
      domains: [
        { name: "1. Troubleshooting", weight: "30%", topics: ["Node & Control Plane Debugging", "Pod/Container CrashLoopBackOff", "DNS & Networking Failures"] },
        { name: "2. Cluster Architecture, Installation & Configuration", weight: "25%", topics: ["kubeadm Cluster Setup & Upgrades", "etcd Backup & Restore", "RBAC & ServiceAccounts"] },
        { name: "3. Services & Networking", weight: "20%", topics: ["ClusterIP, NodePort & LoadBalancer", "Ingress & Gateway API", "NetworkPolicies & CoreDNS"] },
        { name: "4. Workloads & Scheduling", weight: "15%", topics: ["Deployments, DaemonSets & Jobs", "Taints, Tolerations & Affinity", "Resource Limits & HPA"] },
        { name: "5. Storage", weight: "10%", topics: ["StorageClasses", "PersistentVolumes & PVCs", "Access Modes & Volume Expansion"] }
      ]
    },
    notes: [],
    questions: []
  }
};

window.BUILTIN_VIDEOS = [
  {
    id: "TqC1qOfiVcQ",
    title: "Claude Agent SDK [Full Workshop] — Thariq Shihipar",
    channel: "Anthropic",
    tags: ["claude", "ccdv", "ccar", "ccao", "anthropic"],
    sectionTags: ["agent", "orchestration", "workflow", "architecture", "claude code", "evaluation", "debugging"]
  },
  {
    id: "aZLr962R6Ag",
    title: "Building with MCP and the Claude API",
    channel: "Anthropic",
    tags: ["claude", "ccdv", "ccar", "anthropic"],
    sectionTags: ["mcp", "tool", "integration", "application", "api", "prompt", "context", "security"]
  },
  {
    id: "EFmdQfFnPbY",
    title: "Claude Agent SDK Explained: Agent Loop, Subagents, Hooks & MCP",
    channel: "YouTube",
    tags: ["claude", "ccdv", "ccar", "anthropic"],
    sectionTags: ["agent", "orchestration", "subagent", "tool", "mcp", "guardrail", "memory", "context"]
  },
  {
    id: "c3Cn4xYfxJY",
    title: "AWS Certified Solutions Architect – Associate (SAA-C03) Full Course",
    channel: "freeCodeCamp.org",
    tags: ["aws"],
    sectionTags: ["resilient", "architecture", "security", "cost", "high-performing", "networking", "storage", "compute"]
  },
  {
    id: "WZeZZ8_W-M4",
    title: "AWS Certified AI Practitioner (AIF-C01) Full Course",
    channel: "freeCodeCamp.org",
    tags: ["aws", "aif-c01", "mla-c02", "aip-c01", "aib-c01"],
    sectionTags: ["ai", "ml", "generative", "foundation model", "responsible", "security", "governance", "bedrock"]
  },
  {
    id: "OlAmyf8_4O4",
    title: "Google Cloud Associate Cloud Engineer Full Course",
    channel: "freeCodeCamp.org",
    tags: ["google cloud", "gcp", "google workspace"],
    sectionTags: ["cloud", "iam", "network", "compute", "gke", "operations", "security", "architecture"]
  },
  {
    id: "2crRF0euwCY",
    title: "Google Cloud Professional Data Engineer Full Course",
    channel: "YouTube",
    tags: ["google cloud", "gcp"],
    sectionTags: ["data", "pipeline", "ingestion", "storage", "analytics", "processing", "machine learning"]
  },
  {
    id: "FDkIgFUi1y8",
    title: "Google Cloud Professional Data Engineer Course & Practice",
    channel: "YouTube",
    tags: ["google cloud", "gcp"],
    sectionTags: ["data", "pipeline", "bigquery", "pubsub", "dataflow", "reliability", "security"]
  },
  {
    id: "0Hd5vYqin7w",
    title: "Databricks Data Engineer Associate Certification Course",
    channel: "freeCodeCamp.org",
    tags: ["databricks certified data engineer", "databricks de", "dbt"],
    sectionTags: ["lakehouse", "spark", "delta", "elt", "etl", "pipeline", "governance", "unity catalog", "data"]
  },
  {
    id: "tE0CvLjcZQ8",
    title: "Get Ready to be Databricks Certified: Generative AI Engineer Associate",
    channel: "Databricks Official",
    tags: ["databricks certified generative ai", "databricks genai", "databricks certified context engineer", "databricks context"],
    sectionTags: ["design", "rag", "application", "deploy", "serving", "governance", "evaluation", "monitoring", "context"]
  },
  {
    id: "D2TilctGSWc",
    title: "Databricks Certified Generative AI Engineer Associate Full Course",
    channel: "YouTube",
    tags: ["databricks certified generative ai", "databricks genai", "databricks certified context engineer"],
    sectionTags: ["data preparation", "vector search", "application", "mlflow", "deploy", "evaluation"]
  },
  {
    id: "OgR8aa8FNLY",
    title: "Databricks Generative AI Engineer Associate Exam Prep & Practice",
    channel: "YouTube",
    tags: ["databricks certified generative ai", "databricks genai"],
    sectionTags: ["design", "application", "governance", "evaluation", "monitoring"]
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
    title: "Azure AI Fundamentals (AI-900 / AI-901) Roadmap",
    channel: "YouTube",
    tags: ["azure", "ai-900", "ai-901", "ai-103", "ai-200", "ai-300"],
    sectionTags: ["ai", "generative", "agent", "ml", "vision", "nlp"]
  },
  {
    id: "bgj20o0kYKg",
    title: "The Agentic AI Developer: Deep Dive into GitHub GH-600",
    channel: "Microsoft Reactor",
    tags: ["github", "gh-600"],
    sectionTags: ["sdlc", "architecture", "agent", "multi-agent", "guardrail", "accountability"]
  },
  {
    id: "w-Sdb12coVg",
    title: "GH-600 Full Course: GitHub Certified Agentic AI Developer",
    channel: "YouTube",
    tags: ["github", "gh-600"],
    sectionTags: ["tool", "mcp", "environment", "memory", "state", "execution"]
  },
  {
    id: "DcW5bLbzQdk",
    title: "GitHub Agentic AI Developer (GH-600): Complete Exam Prep",
    channel: "YouTube",
    tags: ["github", "gh-600"],
    sectionTags: ["evaluation", "error", "tuning", "guardrail", "multi-agent"]
  },
  {
    id: "5R3sRkf6P7M",
    title: "Complete NCP-GENL Study Guide | NVIDIA Generative AI LLMs",
    channel: "YouTube",
    tags: ["nvidia", "ncp-genl", "ncp-aai", "nca-genl"],
    sectionTags: ["optimization", "gpu", "prompt", "fine-tuning", "deployment", "evaluation", "architecture", "safety", "nemo", "tensorrt"]
  },
  {
    id: "goB0goX3eGU",
    title: "NVIDIA Generative AI LLMs (NCA-GENL) 3-Hour Course",
    channel: "YouTube",
    tags: ["nvidia", "nca-genl", "ncp-genl"],
    sectionTags: ["fundamental", "transformer", "prompt", "rag", "nemo", "nim", "evaluation", "safety"]
  }
];
