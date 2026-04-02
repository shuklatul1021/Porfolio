import { ContentBlock } from "@/app/blog/[blogId]/page";

export const blogData: Record<
  string,
  {
    title: string;
    date: string;
    readTime: string;
    author: string;
    image?: string;
    content: ContentBlock[];
    videoUrl?: string;
    tags: string[];
  }
> = {
  "why-ai-cannot-replace-humans": {
    title: "Why AI Cannot Replace Humans",
    date: "2026-04-02",
    readTime: "9 min read",
    author: "Atul Shukla",
    image: "/imagetest.jpg",
    content: [
      {
        type: "paragraph",
        content:
          "AI can autocomplete code, summarize docs, and help us move faster. But speed is not the same as accountability.",
      },
      {
        type: "paragraph",
        content:
          "I have watched engineers sit for 48 hours to isolate one ugly production bug. That work is exhausting, but it protects users. In the same time, an unchecked AI output can introduce hundreds or thousands of bad lines in one pass.",
      },
      {
        type: "heading",
        content: "The 48-Hour Debugging Reality",
        level: 1,
      },
      {
        type: "paragraph",
        content:
          "Real debugging is not just reading stack traces. It is understanding business rules, old migrations, hidden contracts, and why a tiny change can hurt real people.",
      },
      {
        type: "list",
        content: "What humans bring to hard debugging",
        items: [
          "Context memory across years of code decisions",
          "Ownership when things break at 2 AM",
          "Judgment to choose safety over speed",
          "Ability to ask: what is the blast radius if this is wrong?",
        ],
      },
      {
        type: "heading",
        content: "When AI Creates Velocity and Risk Together",
        level: 1,
      },
      {
        type: "paragraph",
        content:
          "AI can generate a lot of code very quickly. That is useful for scaffolding, but dangerous when teams treat generated code as correct by default.",
      },
      {
        type: "list",
        content: "Common failure pattern",
        items: [
          "A vague prompt produces a confident but incorrect implementation",
          "The team ships without deep review because the output looks polished",
          "Small logic bugs multiply across copied files and helpers",
          "Production incidents appear in places no one manually reasoned about",
        ],
      },
      {
        type: "heading",
        content: "Incidents Are Warnings, Not Memes",
        level: 1,
      },
      {
        type: "paragraph",
        content:
          "Community discussions around the Claude Code incident, the Axios incident, and similar failures point to the same lesson: vibe-coded products can look complete while hiding fragile assumptions.",
      },
      {
        type: "paragraph",
        content:
          "Details differ in every incident, but the pattern repeats: too much trust in generated output, not enough system-level thinking, and weak rollback discipline.",
      },
      {
        type: "heading",
        content: "Where AI Helps and Where Humans Are Non-Negotiable",
        level: 1,
      },
      {
        type: "list",
        content: "Practical boundary",
        items: [
          "**AI is great for:** boilerplate, drafting tests, refactoring suggestions, and exploring options quickly",
          "**Humans are essential for:** architecture decisions, risk trade-offs, incident response, ethics, and final production accountability",
          "**Rule of thumb:** use AI to accelerate thinking, not to replace thinking",
        ],
      },
      {
        type: "heading",
        content: "How to Use AI Without Losing Reliability",
        level: 1,
      },
      {
        type: "list",
        content: "Team checklist",
        items: [
          "Require human review for every AI-generated change in critical paths",
          "Add tests before merge, not after incidents",
          "Use small PRs so bugs do not hide in giant generated diffs",
          "Run chaos drills and rollback rehearsals regularly",
          "Track defect origin: human-written vs AI-generated",
          "Reward engineers for preventing incidents, not just shipping faster",
        ],
      },
      { type: "heading", content: "Final Thought", level: 1 },
      {
        type: "paragraph",
        content:
          "AI will keep getting better, and that is good for engineering. But software is still a human responsibility business. Users do not care who wrote the bug; they care who protects them when things fail.",
      },
    ],
    tags: [
      "AI",
      "Software Engineering",
      "Reliability",
      "Incident Response",
      "Human Judgment",
      "Vibe Coding",
    ],
  },
  "database-sharding-strategies": {
    title:
      "Database Sharding Strategies: A Practical Guide with PostgreSQL and Cloud Spanner",
    date: "2026-01-11",
    readTime: "25 min read",
    author: "Atul Shukla",
    content: [
      {
        type: "paragraph",
        content:
          "As your application grows from thousands to millions of users, you'll eventually hit a wall where vertical scaling (adding more CPU, RAM, disk) becomes prohibitively expensive or simply impossible. This is where database sharding comes in—the practice of horizontally partitioning your data across multiple database instances.",
      },
      {
        type: "paragraph",
        content:
          "In this guide, I'll share practical insights from implementing sharding strategies in production systems using PostgreSQL and Google Cloud Spanner, including the pitfalls to avoid and when each approach makes sense.",
      },

      { type: "heading", content: "What is Database Sharding?", level: 1 },
      {
        type: "paragraph",
        content:
          "Sharding is a database architecture pattern where you split your data across multiple database instances (shards) based on a sharding key. Each shard contains a subset of the total data, allowing you to distribute both the storage and query load.",
      },
      {
        type: "paragraph",
        content:
          "Think of it like this: instead of one massive library containing all books, you create multiple smaller libraries, each responsible for books from certain authors (alphabetically split).",
      },
      {
        type: "list",
        content: "Key terminology",
        items: [
          "Shard: An individual database instance holding a subset of data",
          "Sharding Key: The column(s) used to determine which shard holds a particular row",
          "Shard Map: A lookup table or algorithm that maps sharding keys to specific shards",
        ],
      },

      {
        type: "heading",
        content: "When Do You Actually Need Sharding?",
        level: 1,
      },
      {
        type: "paragraph",
        content:
          "Before diving into implementation, let's be honest: sharding adds significant complexity. You should only consider it when:",
      },
      {
        type: "list",
        content: "When to shard",
        items: [
          "Your dataset exceeds single-server capacity (typically 1TB+ for PostgreSQL)",
          "Query throughput exceeds what read replicas can handle (100K+ QPS)",
          "You need geographic data distribution for latency requirements",
          "Vertical scaling costs become unreasonable (diminishing returns on larger instances)",
        ],
      },

      { type: "heading", content: "What to Try First", level: 2 },
      { type: "paragraph", content: "Before sharding, exhaust these options:" },
      {
        type: "list",
        content: "Alternatives",
        items: [
          "Vertical scaling: Upgrade to larger instances",
          "Read replicas: Offload read queries",
          "Caching: Redis/Memcached for hot data",
          "Query optimization: Proper indexing, query tuning",
          "Table partitioning: PostgreSQL native partitioning (within a single instance)",
        ],
      },

      { type: "heading", content: "Sharding Strategies Explained", level: 1 },

      { type: "heading", content: "1. Range-Based Sharding", level: 2 },
      {
        type: "paragraph",
        content: "Data is distributed based on ranges of the sharding key:",
      },
      {
        type: "code",
        language: "plaintext",
        content: `Shard 1: user_id 1 - 1,000,000
Shard 2: user_id 1,000,001 - 2,000,000
Shard 3: user_id 2,000,001 - 3,000,000`,
      },
      {
        type: "paragraph",
        content:
          "**Pros:** Simple to understand and implement, range queries are efficient, easy to add new shards for new ranges",
      },
      {
        type: "paragraph",
        content:
          "**Cons:** Hotspots if data isn't evenly distributed, requires careful monitoring of shard sizes",
      },
      {
        type: "paragraph",
        content: "**Best for:** Time-series data, monotonically increasing IDs",
      },

      { type: "heading", content: "2. Hash-Based Sharding", level: 2 },
      {
        type: "paragraph",
        content: "A hash function determines which shard stores the data:",
      },
      {
        type: "code",
        language: "python",
        content: `shard_id = hash(user_id) % number_of_shards`,
      },
      {
        type: "paragraph",
        content:
          "**Pros:** Even distribution of data, no hotspot issues, predictable shard assignment",
      },
      {
        type: "paragraph",
        content:
          "**Cons:** Range queries require hitting multiple shards, resharding is painful",
      },
      {
        type: "paragraph",
        content: "**Best for:** User data, randomly distributed keys",
      },

      {
        type: "heading",
        content: "3. Geographic/Directory-Based Sharding",
        level: 2,
      },
      {
        type: "paragraph",
        content: "Data is sharded based on geographic location:",
      },
      {
        type: "code",
        language: "plaintext",
        content: `US-East shard: users in East Coast
US-West shard: users in West Coast
EU shard: users in Europe`,
      },
      {
        type: "paragraph",
        content:
          "**Best for:** Multi-tenant SaaS, global applications with data residency needs",
      },

      {
        type: "heading",
        content: "PostgreSQL Sharding Implementation",
        level: 1,
      },

      {
        type: "heading",
        content: "Application-Level Sharding Example",
        level: 2,
      },
      {
        type: "paragraph",
        content: "The application logic determines which database to query:",
      },
      {
        type: "code",
        language: "python",
        content: `class ShardedDatabase:
    def __init__(self):
        self.shards = {
            0: psycopg2.connect("host=shard0.db user=app"),
            1: psycopg2.connect("host=shard1.db user=app"),
            2: psycopg2.connect("host=shard2.db user=app"),
            3: psycopg2.connect("host=shard3.db user=app"),
        }
        self.num_shards = len(self.shards)
    
    def get_shard(self, user_id):
        """Hash-based sharding"""
        shard_id = hash(user_id) % self.num_shards
        return self.shards[shard_id]
    
    def get_user(self, user_id):
        conn = self.get_shard(user_id)
        cursor = conn.cursor()
        cursor.execute(
            "SELECT * FROM users WHERE user_id = %s", 
            (user_id,)
        )
        return cursor.fetchone()
    
    def get_users_by_email(self, prefix):
        """Cross-shard query - hits all shards"""
        results = []
        for shard_conn in self.shards.values():
            cursor = shard_conn.cursor()
            cursor.execute(
                "SELECT * FROM users WHERE email LIKE %s",
                (f"{prefix}%",)
            )
            results.extend(cursor.fetchall())
        return results`,
      },

      { type: "heading", content: "Foreign Data Wrappers (FDW)", level: 2 },
      { type: "paragraph", content: "PostgreSQL can query remote databases:" },
      {
        type: "code",
        language: "sql",
        content: `-- Create foreign server connections
CREATE SERVER shard1
    FOREIGN DATA WRAPPER postgres_fdw
    OPTIONS (host 'shard1.db', port '5432', dbname 'users');

CREATE SERVER shard2
    FOREIGN DATA WRAPPER postgres_fdw
    OPTIONS (host 'shard2.db', port '5432', dbname 'users');

-- Create foreign tables
CREATE FOREIGN TABLE users_shard1 (
    user_id BIGINT,
    email VARCHAR(255),
    created_at TIMESTAMP
) SERVER shard1 OPTIONS (table_name 'users');

-- Create a view that unions all shards
CREATE VIEW users_all AS
    SELECT * FROM users_shard1
    UNION ALL
    SELECT * FROM users_shard2;`,
      },

      { type: "heading", content: "Citus Extension", level: 2 },
      {
        type: "paragraph",
        content: "Citus transforms PostgreSQL into a distributed database:",
      },
      {
        type: "code",
        language: "sql",
        content: `-- Install Citus extension
CREATE EXTENSION citus;

-- Add worker nodes
SELECT * from citus_add_node('worker1.db', 5432);
SELECT * from citus_add_node('worker2.db', 5432);

-- Create and distribute a table
CREATE TABLE users (
    user_id BIGINT PRIMARY KEY,
    email VARCHAR(255),
    created_at TIMESTAMP
);

-- Distribute by user_id
SELECT create_distributed_table('users', 'user_id');

-- Queries work transparently
SELECT * FROM users WHERE user_id = 12345;`,
      },

      { type: "heading", content: "Cloud Spanner's Approach", level: 1 },
      {
        type: "paragraph",
        content:
          "Google Cloud Spanner handles sharding automatically. Table creation with interleaved tables:",
      },
      {
        type: "code",
        language: "sql",
        content: `-- Parent table
CREATE TABLE Users (
    UserId INT64 NOT NULL,
    Email STRING(255),
    Username STRING(50),
    CreatedAt TIMESTAMP,
) PRIMARY KEY (UserId);

-- Child table with co-location
CREATE TABLE UserOrders (
    UserId INT64 NOT NULL,
    OrderId INT64 NOT NULL,
    OrderData JSON,
    CreatedAt TIMESTAMP,
) PRIMARY KEY (UserId, OrderId),
  INTERLEAVE IN PARENT Users ON DELETE CASCADE;`,
      },

      { type: "heading", content: "Primary Key Design in Spanner", level: 2 },
      { type: "paragraph", content: "**Bad design** (causes hotspots):" },
      {
        type: "code",
        language: "sql",
        content: `PRIMARY KEY (UserId)  -- Auto-incrementing
-- All writes go to the last split!`,
      },
      { type: "paragraph", content: "**Good design** (distributes load):" },
      {
        type: "code",
        language: "sql",
        content: `PRIMARY KEY (UserUuid)  -- UUID v4`,
      },
      { type: "paragraph", content: "✨ **Best design** (optimizes both):" },
      {
        type: "code",
        language: "sql",
        content: `PRIMARY KEY (TenantId, UserId)
-- Even distribution + efficient queries`,
      },

      { type: "heading", content: "Spanner Python Example", level: 2 },
      {
        type: "code",
        language: "python",
        content: `from google.cloud import spanner

spanner_client = spanner.Client(project='your-project')
instance = spanner_client.instance('your-instance')
database = instance.database('your-database')

def insert_user(user_id, email, username):
    def insert_txn(transaction):
        transaction.insert(
            table='Users',
            columns=['UserId', 'Email', 'Username', 'CreatedAt'],
            values=[
                (user_id, email, username, 
                 spanner.COMMIT_TIMESTAMP)
            ]
        )
    database.run_in_transaction(insert_txn)

def get_user_with_orders(user_id):
    """Leverages interleaved tables"""
    with database.snapshot() as snapshot:
        results = snapshot.execute_sql(
            """
            SELECT u.UserId, u.Email, u.Username,
                   ARRAY_AGG(o.OrderId) as Orders
            FROM Users u
            LEFT JOIN UserOrders o ON u.UserId = o.UserId
            WHERE u.UserId = @user_id
            GROUP BY u.UserId, u.Email, u.Username
            """,
            params={'user_id': user_id},
            param_types={'user_id': spanner.param_types.INT64}
        )
        return list(results)`,
      },

      { type: "heading", content: "Performance Comparison", level: 1 },
      {
        type: "paragraph",
        content: "Based on production experience with 50M users:",
      },

      {
        type: "heading",
        content: "PostgreSQL (4 shards, hash-based)",
        level: 2,
      },
      {
        type: "list",
        content: "Performance metrics",
        items: [
          "Single-key read: 2-5ms latency, 50K QPS",
          "Cross-shard query: 50-200ms latency, 2K QPS",
          "Single-shard write: 3-8ms latency, 20K QPS",
          "Distributed transactions: Not supported",
        ],
      },

      {
        type: "heading",
        content: "Cloud Spanner (5 nodes, US multi-region)",
        level: 2,
      },
      {
        type: "list",
        content: "Performance metrics",
        items: [
          "Single-key read: 3-7ms latency, 40K QPS per node",
          "Secondary index query: 10-30ms latency, 15K QPS per node",
          "Write with index: 8-15ms latency, 10K QPS per node",
          "Distributed transaction: 20-50ms latency, 5K QPS per node",
        ],
      },

      {
        type: "heading",
        content: "Consistent Hashing for Resharding",
        level: 2,
      },
      {
        type: "paragraph",
        content: "Minimize data movement when adding shards:",
      },
      {
        type: "code",
        language: "python",
        content: `import hashlib

class ConsistentHashing:
    def __init__(self, num_shards, virtual_nodes=150):
        self.ring = {}
        self.sorted_keys = []
        
        for shard_id in range(num_shards):
            for vnode in range(virtual_nodes):
                key = f"shard{shard_id}-vnode{vnode}"
                hash_val = int(
                    hashlib.md5(key.encode()).hexdigest(), 
                    16
                )
                self.ring[hash_val] = shard_id
        
        self.sorted_keys = sorted(self.ring.keys())
    
    def get_shard(self, key):
        hash_val = int(
            hashlib.md5(str(key).encode()).hexdigest(),
            16
        )
        
        # Find first node >= hash_val
        for ring_key in self.sorted_keys:
            if hash_val <= ring_key:
                return self.ring[ring_key]
        
        # Wrap around
        return self.ring[self.sorted_keys[0]]`,
      },

      { type: "heading", content: "Monitoring Shard Health", level: 2 },
      {
        type: "code",
        language: "python",
        content: `from prometheus_client import Gauge, Histogram

shard_size = Gauge(
    'db_shard_size_bytes',
    'Shard size in bytes',
    ['shard_id']
)

shard_query_latency = Histogram(
    'db_shard_query_duration_seconds',
    'Query latency per shard',
    ['shard_id', 'query_type']
)

def check_shard_balance():
    sizes = [get_shard_size(i) for i in range(num_shards)]
    max_size = max(sizes)
    min_size = min(sizes)
    
    ratio = max_size / min_size if min_size > 0 else float('inf')
    
    if ratio > 1.5:  # 50% imbalance
        alert("Shard imbalance detected", {
            'max_size': max_size,
            'min_size': min_size,
            'ratio': ratio
        })`,
      },

      { type: "heading", content: "Decision Framework", level: 1 },

      {
        type: "heading",
        content: "Choose PostgreSQL sharding when:",
        level: 2,
      },
      {
        type: "list",
        content: "PostgreSQL use cases",
        items: [
          "Budget is constrained",
          "You have strong PostgreSQL expertise in-house",
          "Your query patterns are predictable and single-shard-friendly",
          "You can tolerate eventual consistency",
          "You need maximum control over infrastructure",
        ],
      },

      { type: "heading", content: "Choose Cloud Spanner when:", level: 2 },
      {
        type: "list",
        content: "Spanner use cases",
        items: [
          "You need global distribution with strong consistency",
          "Your team is small and operational overhead is a concern",
          "Budget allows for managed service premium",
          "You need distributed transactions",
          "Your data model requires complex relationships across regions",
        ],
      },

      { type: "heading", content: "Conclusion", level: 1 },
      {
        type: "paragraph",
        content:
          "Database sharding is a powerful tool for scaling, but it's not a silver bullet. Both PostgreSQL and Cloud Spanner can handle massive scale, but they require different approaches and trade-offs.",
      },

      { type: "heading", content: "Key Takeaways", level: 2 },
      {
        type: "list",
        content: "Summary",
        items: [
          "Delay sharding as long as possible—exhaust simpler options first",
          "Choose your sharding key carefully—it's nearly impossible to change later",
          "Design for single-shard queries—cross-shard operations are expensive",
          "Monitor shard balance—hotspots will kill your performance",
          "Plan for resharding—you'll eventually need to add capacity",
          "Test failure scenarios—shards will fail, your application must handle it",
        ],
      },

      {
        type: "paragraph",
        content:
          'The "best" approach depends entirely on your specific requirements, team expertise, and budget constraints. Start simple, measure everything, and scale when the data tells you it\'s time.',
      },
    ],
    tags: [
      "Database",
      "Sharding",
      "PostgreSQL",
      "Cloud Spanner",
      "Distributed Systems",
      "Architecture",
      "Performance",
      "Scalability",
    ],
  },
  "github-actions-cicd-pipeline-template": {
    title:
      "My GitHub Actions CI/CD Pipeline Template for Multi-Environment Deployments",
    date: "2026-01-16",
    readTime: "35 min read",
    author: "Atul Shukla",
    content: [
      {
        type: "paragraph",
        content:
          "After countless iterations, failed deployments, and late-night debugging sessions, I've refined a GitHub Actions CI/CD pipeline that's been running reliably in production for over a year. This template handles everything from code linting to multi-environment deployments across development, staging, and production.",
      },
      {
        type: "paragraph",
        content:
          "Today, I'm sharing the complete setup—every workflow file, secret configuration, and lesson learned the hard way.",
      },
      { type: "heading", content: "Table of Contents", level: 2 },
      {
        type: "list",
        content: "Navigation",
        items: [
          "Why GitHub Actions?",
          "Architecture Overview",
          "Repository Structure",
          "The Complete Workflow Files",
          "Environment Configuration",
          "Secrets Management",
          "Advanced Patterns",
          "Monitoring and Notifications",
          "Common Pitfalls and Solutions",
        ],
      },
      { type: "heading", content: "Why GitHub Actions?", level: 2 },
      {
        type: "paragraph",
        content:
          "Before we dive in, here's why I chose GitHub Actions over alternatives like Jenkins, GitLab CI, or CircleCI:",
      },
      {
        type: "list",
        content: "Pros",
        items: [
          "Native GitHub integration (no external service needed)",
          "Free for public repos, generous free tier for private repos",
          "Massive ecosystem of pre-built actions",
          "Matrix builds for testing across multiple versions",
          "Self-hosted runners for sensitive workloads",
          "Built-in secrets management",
        ],
      },
      {
        type: "list",
        content: "Cons",
        items: [
          "Verbose YAML syntax",
          "Limited to 6 hours per job",
          "Debugging can be painful (but we'll fix that)",
          "Cost can add up for private repos at scale",
        ],
      },
      {
        type: "paragraph",
        content:
          "For most projects, especially those already on GitHub, the benefits far outweigh the drawbacks.",
      },
      { type: "heading", content: "Architecture Overview", level: 2 },
      {
        type: "paragraph",
        content: "Here's the complete CI/CD flow we'll be building:",
      },
      {
        type: "code",
        language: "plaintext",
        content: `┌─────────────────────────────────────────────────────────────┐
│                    GitHub Actions Workflow                  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Pull Request → Lint → Test → Build → Security Scan         │
│                             ↓                               │
│  Push to main → All Above + Deploy to Dev → E2E Tests       │
│                             ↓                               │
│  Tag (v*.*.*) → Deploy to Staging → Smoke Tests             │
│                             ↓                               │
│  Manual Approval → Deploy to Production → Health Check      │
│                             ↓                               │
│  Rollback on Failure                                        │
└─────────────────────────────────────────────────────────────┘`,
      },
      {
        type: "list",
        content: "Key Features",
        items: [
          "Automatic deployment to dev on every merge to main",
          "Tag-based deployment to staging",
          "Manual approval gate for production",
          "Automatic rollback on deployment failure",
          "Parallel test execution",
          "Docker layer caching",
          "Slack/Discord notifications",
          "Deployment metrics to Prometheus",
        ],
      },
      { type: "heading", content: "Repository Structure", level: 2 },
      {
        type: "code",
        language: "plaintext",
        content: `.
├── .github/
│   ├── workflows/
│   │   ├── ci.yml                    # Main CI pipeline
│   │   ├── deploy.yml                # Deployment workflow
│   │   ├── reusable-test.yml         # Reusable test workflow
│   │   └── reusable-deploy.yml       # Reusable deploy workflow
│   └── actions/
│       ├── setup-node/               # Custom composite action
│       └── docker-build-push/        # Custom Docker action
├── src/
├── tests/
├── infrastructure/
│   ├── kubernetes/
│   │   ├── base/
│   │   └── overlays/
│   │       ├── dev/
│   │       ├── staging/
│   │       └── production/
│   └── terraform/
├── scripts/
│   ├── deploy.sh
│   ├── rollback.sh
│   └── health-check.sh
├── Dockerfile
├── docker-compose.yml
└── package.json`,
      },
      { type: "heading", content: "The Complete Workflow Files", level: 2 },
      { type: "heading", content: "1. Main CI Workflow", level: 3 },
      {
        type: "paragraph",
        content: "This runs on every pull request and push to main:",
      },
      {
        type: "code",
        language: "yaml",
        content: `name: CI Pipeline

on:
  pull_request:
    branches: [main, develop]
  push:
    branches: [main, develop]
  workflow_dispatch: # Manual trigger

env:
  NODE_VERSION: '20'
  PYTHON_VERSION: '3.11'
  GO_VERSION: '1.21'

jobs:
  # Job 1: Code Quality Checks
  lint:
    name: Lint and Format Check
    runs-on: ubuntu-latest
    timeout-minutes: 10
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        with:
          fetch-depth: 0
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: \${{ env.NODE_VERSION }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run ESLint
        run: npm run lint
      
      - name: Run Prettier
        run: npm run format:check
      
      - name: TypeScript type check
        run: npm run type-check`,
      },
      { type: "heading", content: "2. Reusable Deployment Workflow", level: 3 },
      {
        type: "paragraph",
        content:
          "This reusable workflow handles deployments to any environment:",
      },
      {
        type: "code",
        language: "yaml",
        content: `name: Reusable Deploy

on:
  workflow_call:
    inputs:
      environment:
        required: true
        type: string
        description: 'Target environment (development, staging, production)'
      image-tag:
        required: true
        type: string
        description: 'Docker image tag to deploy'

jobs:
  deploy:
    name: Deploy to \${{ inputs.environment }}
    runs-on: ubuntu-latest
    environment:
      name: \${{ inputs.environment }}
      url: \${{ steps.deploy.outputs.app-url }}
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
      
      - name: Setup kubectl
        uses: azure/setup-kubectl@v4
        with:
          version: 'v1.28.0'
      
      - name: Deploy to Kubernetes
        id: deploy
        run: |
          kubectl apply -f k8s/
          kubectl rollout status deployment/myapp`,
      },
      { type: "heading", content: "Environment Configuration", level: 2 },
      { type: "heading", content: "Setting Up GitHub Environments", level: 3 },
      {
        type: "list",
        content: "Steps",
        items: [
          "Navigate to Settings → Environments in your repository",
          "Create three environments: development, staging, production",
        ],
      },
      {
        type: "paragraph",
        content:
          "**Development Environment:** No protection rules, automatically deploys on merge to main",
      },
      {
        type: "paragraph",
        content:
          "**Staging Environment:** Required reviewers: 1 (optional), Wait timer: 0 minutes, Deployment branches: Only protected branches + tags",
      },
      {
        type: "paragraph",
        content:
          "**Production Environment:** Required reviewers: 2+ team leads, Wait timer: 30 minutes (cooling period), Deployment branches: Only tags matching v*.*.*",
      },
      { type: "heading", content: "Secrets Management", level: 2 },
      {
        type: "paragraph",
        content:
          "Navigate to Settings → Secrets and variables → Actions to configure:",
      },
      {
        type: "code",
        language: "bash",
        content: `# Docker Registry
DOCKER_USERNAME=your_dockerhub_username
DOCKER_PASSWORD=your_dockerhub_token

# AWS Credentials
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=...

# External Services
SNYK_TOKEN=...
CODECOV_TOKEN=...
SLACK_WEBHOOK=https://hooks.slack.com/services/...

# Database (per environment)
DEV_DATABASE_URL=postgres://...
STAGING_DATABASE_URL=postgres://...
PROD_DATABASE_URL=postgres://...`,
      },
      { type: "heading", content: "Using GitHub CLI to Add Secrets", level: 3 },
      {
        type: "code",
        language: "bash",
        content: `# Install GitHub CLI
brew install gh  # macOS

# Authenticate
gh auth login

# Add secrets
gh secret set DOCKER_USERNAME
gh secret set DOCKER_PASSWORD
gh secret set AWS_ACCESS_KEY_ID

# Add environment-specific secrets
gh secret set DATABASE_URL --env development
gh secret set DATABASE_URL --env staging
gh secret set DATABASE_URL --env production`,
      },
      { type: "heading", content: "Advanced Patterns", level: 2 },
      {
        type: "heading",
        content: "Pattern 1: Conditional Deployment Based on Changed Files",
        level: 3,
      },
      {
        type: "paragraph",
        content: "Only deploy services that have changed:",
      },
      {
        type: "code",
        language: "yaml",
        content: `name: Smart Deploy

on:
  push:
    branches: [main]

jobs:
  detect-changes:
    runs-on: ubuntu-latest
    outputs:
      api: \${{ steps.filter.outputs.api }}
      frontend: \${{ steps.filter.outputs.frontend }}
    
    steps:
      - uses: actions/checkout@v4
      
      - uses: dorny/paths-filter@v3
        id: filter
        with:
          filters: |
            api:
              - 'src/api/**'
            frontend:
              - 'src/frontend/**'

  deploy-api:
    needs: detect-changes
    if: needs.detect-changes.outputs.api == 'true'
    runs-on: ubuntu-latest
    steps:
      - name: Deploy API
        run: echo "Deploying API..."`,
      },
      {
        type: "heading",
        content: "Pattern 2: Parallel Test Execution",
        level: 3,
      },
      {
        type: "code",
        language: "yaml",
        content: `test:
  runs-on: ubuntu-latest
  strategy:
    matrix:
      shard: [1, 2, 3, 4]
  
  steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
    
    - name: Run tests (shard \${{ matrix.shard }}/4)
      run: |
        npm run test -- --shard=\${{ matrix.shard }}/4`,
      },
      { type: "heading", content: "Monitoring and Notifications", level: 2 },
      { type: "heading", content: "Slack Notifications", level: 3 },
      {
        type: "code",
        language: "yaml",
        content: `notify:
  runs-on: ubuntu-latest
  if: always()
  needs: [deploy]
  
  steps:
    - name: Slack Notification
      uses: 8398a7/action-slack@v3
      with:
        status: \${{ job.status }}
        text: |
          Deployment Status: \${{ job.status }}
          Commit: \${{ github.sha }}
          Author: \${{ github.actor }}
        webhook_url: \${{ secrets.SLACK_WEBHOOK }}`,
      },
      { type: "heading", content: "Common Pitfalls and Solutions", level: 2 },
      {
        type: "heading",
        content: "Pitfall 1: Secrets Not Available in Pull Requests from Forks",
        level: 3,
      },
      {
        type: "paragraph",
        content:
          "**Problem:** Secrets aren't accessible in PRs from forks for security reasons.",
      },
      {
        type: "paragraph",
        content:
          "**Solution:** Use pull_request_target with caution, or skip secret-dependent jobs for fork PRs.",
      },
      {
        type: "heading",
        content: "Pitfall 2: Docker Build Context Too Large",
        level: 3,
      },
      {
        type: "paragraph",
        content:
          "**Problem:** Slow builds due to large context being sent to Docker daemon.",
      },
      {
        type: "paragraph",
        content:
          "**Solution:** Use .dockerignore to exclude unnecessary files like node_modules, .git, coverage, etc.",
      },
      {
        type: "heading",
        content: "Pitfall 3: Workflow Runs Taking Too Long",
        level: 3,
      },
      {
        type: "paragraph",
        content: "**Problem:** Jobs timing out or taking 20+ minutes.",
      },
      {
        type: "paragraph",
        content:
          "**Solution:** Parallelize independent jobs instead of running them sequentially. Break test suites into parallel shards.",
      },
      { type: "heading", content: "Pitfall 4: Caching Not Working", level: 3 },
      {
        type: "paragraph",
        content: "**Problem:** Cache never hits, builds still slow.",
      },
      {
        type: "paragraph",
        content:
          "**Solution:** Debug cache keys by logging the hash values and verify the cache paths are correct.",
      },
      {
        type: "heading",
        content: "Pitfall 5: Security - Exposing Secrets in Logs",
        level: 3,
      },
      {
        type: "paragraph",
        content: "**Problem:** Accidentally logging sensitive data.",
      },
      {
        type: "paragraph",
        content:
          "**Solution:** Always mask secrets using ::add-mask:: and never echo them directly in run commands.",
      },
      {
        type: "heading",
        content: "Complete Example: Production Node.js API",
        level: 2,
      },
      {
        type: "paragraph",
        content:
          "Here's everything together for a production Node.js + PostgreSQL + Redis API:",
      },
      {
        type: "code",
        language: "yaml",
        content: `name: Production Pipeline

on:
  push:
    branches: [main]
    tags: ['v*.*.*']
  pull_request:
    branches: [main]

env:
  NODE_VERSION: '20'
  REGISTRY: ghcr.io
  IMAGE_NAME: \${{ github.repository }}

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: \${{ env.NODE_VERSION }}
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check
      - run: npm audit --production

  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: postgres
      redis:
        image: redis:7-alpine
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test -- --coverage

  build:
    needs: [validate, test]
    if: github.ref == 'refs/heads/main' || startsWith(github.ref, 'refs/tags/v')
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: docker/build-push-action@v5
        with:
          context: .
          push: true
          tags: \${{ env.REGISTRY }}/\${{ env.IMAGE_NAME }}:latest
          cache-from: type=gha
          cache-to: type=gha,mode=max`,
      },
      { type: "heading", content: "Conclusion", level: 2 },
      {
        type: "paragraph",
        content:
          "This CI/CD pipeline template has served me well across multiple production applications. The key principles that make it work:",
      },
      {
        type: "list",
        content: "Key Principles",
        items: [
          "Fail fast: Run quick checks (linting, type checking) before expensive operations",
          "Parallelize: Run independent jobs concurrently",
          "Cache aggressively: Dependencies, build artifacts, Docker layers",
          "Secure by default: Never log secrets, use environment protection rules",
          "Make it observable: Notifications, metrics, deployment tracking",
          "Test your rollbacks: They will save you during incidents",
          "Keep it DRY: Reusable workflows reduce duplication and errors",
        ],
      },
      {
        type: "paragraph",
        content:
          "Feel free to fork this template and adapt it to your needs. The complete code is available in my GitHub repository.",
      },
      { type: "heading", content: "What's Next?", level: 3 },
      {
        type: "list",
        content: "Future Enhancements",
        items: [
          "Add integration with feature flag systems (LaunchDarkly, Unleash)",
          "Implement canary deployments with progressive rollout",
          "Add automatic performance regression testing",
          "Integrate with incident management (PagerDuty, Opsgenie)",
        ],
      },
      {
        type: "paragraph",
        content:
          "Have questions or improvements? Drop a comment below or open an issue on GitHub!",
      },
      { type: "heading", content: "Resources", level: 2 },
      {
        type: "list",
        content: "Helpful Links",
        items: [
          "GitHub Actions Documentation: https://docs.github.com/en/actions",
          "Awesome Actions - Curated List: https://github.com/sdras/awesome-actions",
          "GitHub Actions Samples: https://github.com/actions/starter-workflows",
          "Security Best Practices: https://docs.github.com/en/actions/security-guides/security-hardening-for-github-actions",
        ],
      },
    ],
    tags: [
      "CI/CD",
      "GitHub Actions",
      "DevOps",
      "Automation",
      "Deployment",
      "Kubernetes",
      "Docker",
      "Best Practices",
    ],
  },

  "dockerfile-nextjs-with-and-without-orm": {
    title:
      "Writing a Dockerfile for Next.js — With ORM (Prisma / Drizzle) and Without ORM",
    date: "2026-03-02",
    readTime: "15 min read",
    author: "Atul Shukla",
    content: [
      {
        type: "paragraph",
        content:
          "Containerizing a Next.js application with Docker seems straightforward — until you add an ORM like **Prisma** or **Drizzle** into the mix. The build process, binary generation, schema management, and migration steps all need careful handling inside your Dockerfile.",
      },
      {
        type: "paragraph",
        content:
          "In this guide, I'll walk you through three production-grade Dockerfiles: one for a **plain Next.js app without an ORM**, one using **Prisma ORM**, and one using **Drizzle ORM**. Each uses multi-stage builds for minimal image size and follows security best practices.",
      },

      {
        type: "heading",
        content: "Why Does the ORM Matter for Docker?",
        level: 1,
      },
      {
        type: "paragraph",
        content:
          "Without an ORM, your Next.js Dockerfile is simple — install deps, build, copy standalone output, done. But ORMs introduce extra steps:",
      },
      {
        type: "list",
        content: "ORM-specific Docker challenges",
        items: [
          "**Prisma** generates a query engine binary during `prisma generate` — this binary must be present in the final image",
          "**Prisma** needs the schema file (`prisma/schema.prisma`) at build time and sometimes at runtime",
          "**Drizzle** is lighter — no binary generation — but you still need the schema and migration setup",
          "**Database migrations** should ideally run before the app starts, not during the Docker build",
          "**Environment variables** like `DATABASE_URL` must be available at the right stages",
        ],
      },

      { type: "heading", content: "Prerequisites", level: 1 },
      {
        type: "list",
        content: "What you need",
        items: [
          "Docker installed (Docker Desktop or Docker Engine)",
          "A Next.js 14+ project with App Router",
          "next.config.mjs with `output: 'standalone'` enabled",
          "Prisma or Drizzle set up in your project (for ORM sections)",
          "Basic understanding of multi-stage Docker builds",
        ],
      },

      {
        type: "heading",
        content: "Step 1: Configure Next.js Standalone Output",
        level: 1,
      },
      {
        type: "paragraph",
        content:
          "Regardless of whether you use an ORM, always enable standalone output. This creates a self-contained build with only the necessary node_modules:",
      },
      {
        type: "code",
        language: "javascript",
        content: `/** @type {import('next').NextConfig} */\nconst nextConfig = {\n  output: 'standalone',\n}\n\nexport default nextConfig`,
      },

      { type: "heading", content: "Step 2: Create .dockerignore", level: 1 },
      {
        type: "code",
        language: "plaintext",
        content: `node_modules\n.next\nout\n.git\n.gitignore\n.vscode\n.idea\n.DS_Store\n.env*.local\nnpm-debug.log*\nDockerfile*\ndocker-compose*\n.dockerignore\nREADME.md`,
      },

      {
        type: "heading",
        content: "Dockerfile WITHOUT ORM (Plain Next.js)",
        level: 1,
      },
      {
        type: "paragraph",
        content:
          "This is the simplest version — no database, no ORM, just a clean Next.js build. Perfect for static sites, marketing pages, or apps that call external APIs.",
      },
      {
        type: "code",
        language: "dockerfile",
        content: `# ---- Stage 1: Dependencies ----\nFROM node:20-alpine AS deps\nRUN apk add --no-cache libc6-compat\nWORKDIR /app\n\nCOPY package.json package-lock.json ./\nRUN npm ci\n\n# ---- Stage 2: Build ----\nFROM node:20-alpine AS builder\nWORKDIR /app\n\nCOPY --from=deps /app/node_modules ./node_modules\nCOPY . .\n\nENV NEXT_TELEMETRY_DISABLED=1\nENV NODE_ENV=production\n\nRUN npm run build\n\n# ---- Stage 3: Runner ----\nFROM node:20-alpine AS runner\nWORKDIR /app\n\nENV NODE_ENV=production\nENV NEXT_TELEMETRY_DISABLED=1\n\nRUN addgroup --system --gid 1001 nodejs\nRUN adduser --system --uid 1001 nextjs\n\nCOPY --from=builder /app/public ./public\nCOPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./\nCOPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static\n\nUSER nextjs\n\nEXPOSE 3000\nENV PORT=3000\nENV HOSTNAME="0.0.0.0"\n\nCMD ["node", "server.js"]`,
      },
      {
        type: "paragraph",
        content:
          "This is clean, fast, and produces an image around **~150MB**. Three stages: install deps, build, run. No extra complexity.",
      },

      { type: "heading", content: "Dockerfile WITH Prisma ORM", level: 1 },
      {
        type: "paragraph",
        content:
          "**Prisma** is the most popular TypeScript ORM. It uses a **query engine binary** that gets generated during `prisma generate`. This binary is platform-specific — so it must be generated inside the Docker container (Linux), not on your macOS/Windows host.",
      },

      {
        type: "heading",
        content: "Key Prisma Docker Considerations",
        level: 2,
      },
      {
        type: "list",
        content: "Prisma-specific requirements",
        items: [
          "**`prisma generate`** must run after `npm ci` to create the query engine for the container's platform (linux-musl for Alpine)",
          "**The Prisma client and engine** live in `node_modules/.prisma` — this must be available during the build AND in the runner",
          "**`prisma/schema.prisma`** must be copied before running generate",
          "**Migrations** should run at container startup, not during build (the DB may not be reachable at build time)",
          "**`DATABASE_URL`** is needed at runtime, not build time (use a dummy value during build if Prisma complains)",
        ],
      },
      {
        type: "code",
        language: "dockerfile",
        content: `# ---- Stage 1: Dependencies ----\nFROM node:20-alpine AS deps\nRUN apk add --no-cache libc6-compat openssl\nWORKDIR /app\n\nCOPY package.json package-lock.json ./\nCOPY prisma ./prisma/\n\nRUN npm ci\n\n# Generate Prisma Client (must happen inside the container for correct binary)\nRUN npx prisma generate\n\n# ---- Stage 2: Build ----\nFROM node:20-alpine AS builder\nRUN apk add --no-cache libc6-compat openssl\nWORKDIR /app\n\nCOPY --from=deps /app/node_modules ./node_modules\nCOPY . .\n\nENV NEXT_TELEMETRY_DISABLED=1\nENV NODE_ENV=production\n\n# Prisma needs DATABASE_URL at build time for some setups\n# Use a dummy URL if your build doesn't need DB access\nENV DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy"\n\nRUN npm run build\n\n# ---- Stage 3: Runner ----\nFROM node:20-alpine AS runner\nRUN apk add --no-cache openssl\nWORKDIR /app\n\nENV NODE_ENV=production\nENV NEXT_TELEMETRY_DISABLED=1\n\nRUN addgroup --system --gid 1001 nodejs\nRUN adduser --system --uid 1001 nextjs\n\nCOPY --from=builder /app/public ./public\nCOPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./\nCOPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static\n\n# Copy Prisma schema and generated client for runtime\nCOPY --from=builder /app/prisma ./prisma\nCOPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma\nCOPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma\n\nUSER nextjs\n\nEXPOSE 3000\nENV PORT=3000\nENV HOSTNAME="0.0.0.0"\n\n# Run migrations then start the server\nCMD ["sh", "-c", "npx prisma migrate deploy && node server.js"]`,
      },

      {
        type: "heading",
        content: "Understanding the Prisma Dockerfile",
        level: 2,
      },
      {
        type: "list",
        content: "Key differences from plain Dockerfile",
        items: [
          "**`openssl` package** — Prisma's query engine depends on OpenSSL; Alpine doesn't include it by default",
          "**`COPY prisma ./prisma/`** in deps stage — the schema must be present for `prisma generate`",
          "**`npx prisma generate`** after `npm ci` — generates the linux-musl query engine binary",
          "**Dummy `DATABASE_URL`** — some Prisma setups validate the URL at build time; a dummy value prevents errors",
          "**Copy `.prisma` and `@prisma`** to runner — the standalone output doesn't include these automatically",
          "**`prisma migrate deploy`** at startup — runs pending migrations against the real database before starting",
        ],
      },

      { type: "heading", content: "Dockerfile WITH Drizzle ORM", level: 1 },
      {
        type: "paragraph",
        content:
          "**Drizzle ORM** is a lightweight, SQL-first TypeScript ORM. Unlike Prisma, Drizzle has **no binary generation step** — it's pure TypeScript/JavaScript. This makes Docker builds simpler and faster.",
      },

      {
        type: "heading",
        content: "Key Drizzle Docker Considerations",
        level: 2,
      },
      {
        type: "list",
        content: "Drizzle-specific notes",
        items: [
          "**No `generate` step** — Drizzle schema is pure TypeScript, no binary to generate",
          "**Migrations** are plain SQL files managed by `drizzle-kit` — run them at startup",
          "**`drizzle.config.ts`** and the `drizzle/` migration folder must be in the final image if you run migrations at startup",
          "**Much simpler** than Prisma — the Dockerfile is nearly identical to the plain version",
        ],
      },
      {
        type: "code",
        language: "dockerfile",
        content: `# ---- Stage 1: Dependencies ----\nFROM node:20-alpine AS deps\nRUN apk add --no-cache libc6-compat\nWORKDIR /app\n\nCOPY package.json package-lock.json ./\nRUN npm ci\n\n# ---- Stage 2: Build ----\nFROM node:20-alpine AS builder\nWORKDIR /app\n\nCOPY --from=deps /app/node_modules ./node_modules\nCOPY . .\n\nENV NEXT_TELEMETRY_DISABLED=1\nENV NODE_ENV=production\n\nRUN npm run build\n\n# ---- Stage 3: Runner ----\nFROM node:20-alpine AS runner\nWORKDIR /app\n\nENV NODE_ENV=production\nENV NEXT_TELEMETRY_DISABLED=1\n\nRUN addgroup --system --gid 1001 nodejs\nRUN adduser --system --uid 1001 nextjs\n\nCOPY --from=builder /app/public ./public\nCOPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./\nCOPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static\n\n# Copy Drizzle migration files for runtime migrations\nCOPY --from=builder /app/drizzle ./drizzle\nCOPY --from=builder /app/drizzle.config.ts ./\n\nUSER nextjs\n\nEXPOSE 3000\nENV PORT=3000\nENV HOSTNAME="0.0.0.0"\n\n# Run Drizzle migrations then start the server\nCMD ["sh", "-c", "npx drizzle-kit migrate && node server.js"]`,
      },

      {
        type: "heading",
        content: "Drizzle vs Prisma: Docker Comparison",
        level: 2,
      },
      {
        type: "code",
        language: "plaintext",
        content: `Feature                 | Prisma                      | Drizzle\n------------------------|-----------------------------|----------------------------\nBinary generation       | Yes (prisma generate)       | No\nExtra OS packages       | openssl required            | None\nBuild complexity        | Medium                      | Low\nSchema format           | .prisma file                | TypeScript files\nMigration command       | prisma migrate deploy       | drizzle-kit migrate\nRuntime deps in image   | .prisma + @prisma folders   | drizzle/ folder only\nImage size impact       | +10-20MB for engine         | Negligible\nCold start impact       | Slightly slower             | Minimal`,
      },

      { type: "heading", content: "Running Migrations Properly", level: 1 },
      {
        type: "paragraph",
        content:
          "A common mistake is running migrations during `docker build`. Don't do this — the database likely isn't reachable during the build. Instead, run migrations at container startup:",
      },
      {
        type: "code",
        language: "bash",
        content: `# Option 1: CMD in Dockerfile (shown above)\nCMD ["sh", "-c", "npx prisma migrate deploy && node server.js"]\n\n# Option 2: Entrypoint script\n# Create a start.sh:\n#!/bin/sh\nset -e\nnpx prisma migrate deploy\nnode server.js\n\n# Option 3: Docker Compose with depends_on\n# Run migration as a separate service before the app starts`,
      },

      { type: "heading", content: "Docker Compose with Database", level: 1 },
      {
        type: "paragraph",
        content:
          "Here's a full `docker-compose.yml` that runs your Next.js app with a PostgreSQL database — works for both Prisma and Drizzle:",
      },
      {
        type: "code",
        language: "yaml",
        content: `version: '3.8'\n\nservices:\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_USER: myuser\n      POSTGRES_PASSWORD: mypassword\n      POSTGRES_DB: mydb\n    volumes:\n      - postgres_data:/var/lib/postgresql/data\n    ports:\n      - "5432:5432"\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U myuser -d mydb"]\n      interval: 5s\n      timeout: 5s\n      retries: 5\n\n  app:\n    build:\n      context: .\n      dockerfile: Dockerfile\n    ports:\n      - "3000:3000"\n    environment:\n      DATABASE_URL: postgresql://myuser:mypassword@db:5432/mydb\n      NODE_ENV: production\n    depends_on:\n      db:\n        condition: service_healthy\n    restart: unless-stopped\n\nvolumes:\n  postgres_data:`,
      },

      { type: "heading", content: "Building and Testing", level: 1 },
      {
        type: "code",
        language: "bash",
        content: `# Build the image\ndocker build -t my-nextjs-app .\n\n# Run with Docker Compose (includes database)\ndocker compose up -d\n\n# Check logs\ndocker compose logs -f app\n\n# Verify migrations ran\ndocker compose exec app npx prisma migrate status\n# or for Drizzle:\ndocker compose exec app npx drizzle-kit check`,
      },

      { type: "heading", content: "Security Best Practices", level: 1 },
      {
        type: "list",
        content: "Security tips",
        items: [
          "**Non-root user:** Always run as the `nextjs` user, never root",
          "**Alpine base:** Smaller attack surface than Debian-based images",
          "**No source code in runner:** Only compiled output reaches the final stage",
          "**Secrets management:** Never bake `DATABASE_URL` into the image — pass it at runtime via env vars or a secrets manager",
          "**Pin Node.js versions:** Use `node:20.11-alpine` instead of `node:20-alpine` for reproducibility",
          "**Scan images:** Run `docker scout cve my-nextjs-app` to check for vulnerabilities",
        ],
      },

      { type: "heading", content: "Common Issues and Fixes", level: 1 },
      {
        type: "list",
        content: "Troubleshooting",
        items: [
          "**Prisma: 'Cannot find module .prisma/client'** — You forgot to copy `node_modules/.prisma` to the runner stage",
          "**Prisma: 'Query engine binary not found'** — `prisma generate` wasn't run inside the Docker container (Alpine needs linux-musl binary)",
          "**Prisma: 'Error validating datasource'** — Set a dummy `DATABASE_URL` env during the build stage",
          "**Drizzle: 'Migration folder not found'** — Copy the `drizzle/` folder to the runner stage",
          "**Both: 'ECONNREFUSED connecting to database'** — Database isn't ready yet; use healthchecks and `depends_on` in Compose",
          "**Standalone output missing** — Ensure `output: 'standalone'` is in `next.config.mjs`",
        ],
      },

      { type: "heading", content: "Conclusion", level: 1 },
      {
        type: "paragraph",
        content:
          "The key takeaway is simple: **without an ORM**, your Dockerfile is clean and minimal. **With Prisma**, you need extra steps for binary generation and copying runtime files. **With Drizzle**, it's almost as simple as no ORM — just copy migration files.",
      },
      {
        type: "list",
        content: "Summary",
        items: [
          "Always use `output: 'standalone'` for Docker builds",
          "Without ORM: simplest Dockerfile, ~150MB image",
          "Prisma: add `prisma generate`, copy `.prisma` + `@prisma` to runner, install `openssl`",
          "Drizzle: copy `drizzle/` folder to runner — no binary generation needed",
          "Run migrations at container startup, not during build",
          "Use Docker Compose with healthchecks for database dependencies",
        ],
      },

      { type: "heading", content: "Resources", level: 2 },
      {
        type: "list",
        content: "Helpful links",
        items: [
          "Prisma Docker Documentation: https://www.prisma.io/docs/guides/deployment/deployment-guides/deploying-to-docker",
          "Drizzle ORM Docs: https://orm.drizzle.team/docs/overview",
          "Next.js Standalone Output: https://nextjs.org/docs/app/api-reference/config/next-config-js/output",
          "Docker Multi-Stage Builds: https://docs.docker.com/build/building/multi-stage/",
          "Next.js Docker Example: https://github.com/vercel/next.js/tree/canary/examples/with-docker",
        ],
      },
    ],
    tags: [
      "Docker",
      "Next.js",
      "Prisma",
      "Drizzle",
      "ORM",
      "DevOps",
      "Containerization",
      "Database",
      "Deployment",
    ],
  },
};
