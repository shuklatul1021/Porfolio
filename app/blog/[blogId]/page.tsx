"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { notFound } from "next/navigation";
import { JSX } from "react/jsx-dev-runtime";

type ContentBlock = {
  type: "paragraph" | "heading" | "code" | "list";
  content: string;
  language?: string;
  level?: number;
  items?: string[];
};

const blogData: Record<
  string,
  {
    title: string;
    date: string;
    readTime: string;
    author: string;
    content: ContentBlock[];
    videoUrl?: string;
    tags: string[];
  }
> = {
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
      { type: "paragraph", content: "❌ **Bad design** (causes hotspots):" },
      {
        type: "code",
        language: "sql",
        content: `PRIMARY KEY (UserId)  -- Auto-incrementing
-- All writes go to the last split!`,
      },
      { type: "paragraph", content: "✅ **Good design** (distributes load):" },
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
};

export default async function BlogView({
  params,
}: {
  params: Promise<{ blogId: string }>;
}) {
  const router = useRouter();
  const { blogId } = await params;
  const blog = blogData[blogId];

  if (!blog) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-secondary/30 py-12"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Button
            variant="ghost"
            onClick={() => router.push("/#blog")}
            className="mb-6 -ml-2 hover:bg-accent"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Button>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-6"
          >
            {blog.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <time dateTime={blog.date}>
                {new Date(blog.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{blog.readTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>By {blog.author}</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
        {/* Video Section */}
        {blog.videoUrl && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12"
          >
            <div className="relative aspect-video rounded-lg overflow-hidden bg-secondary/30 shadow-xl">
              <iframe
                src={blog.videoUrl}
                title={blog.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </motion.div>
        )}

        {/* Article Content */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="prose prose-lg prose-neutral dark:prose-invert max-w-none"
        >
          {blog.content.map((block, index) => {
            // Render heading
            if (block.type === "heading") {
              const HeadingTag =
                `h${block.level}` as keyof JSX.IntrinsicElements;
              const headingClasses =
                block.level === 1
                  ? "text-3xl font-bold text-foreground mt-12 mb-6 pb-3 border-b border-border"
                  : "text-2xl font-semibold text-foreground mt-8 mb-4";

              return (
                <HeadingTag key={index} className={headingClasses}>
                  {block.content}
                </HeadingTag>
              );
            }

            // Render code block
            if (block.type === "code") {
              return (
                <div key={index} className="my-6">
                  <pre className="bg-secondary/50 border border-border rounded-lg p-4 overflow-x-auto">
                    <code
                      className={`language-${block.language} text-sm text-foreground/90`}
                    >
                      {block.content}
                    </code>
                  </pre>
                </div>
              );
            }

            // Render list
            if (block.type === "list" && block.items) {
              return (
                <ul key={index} className="space-y-2 my-4 ml-6">
                  {block.items.map((item, i) => (
                    <li
                      key={i}
                      className="text-foreground/80 leading-relaxed list-disc"
                    >
                      {item.split("**").map((part, j) =>
                        j % 2 === 0 ? (
                          part
                        ) : (
                          <strong
                            key={j}
                            className="font-semibold text-foreground"
                          >
                            {part}
                          </strong>
                        )
                      )}
                    </li>
                  ))}
                </ul>
              );
            }

            // Render paragraph
            return (
              <p
                key={index}
                className="text-foreground/80 leading-relaxed mb-6"
              >
                {block.content.split("**").map((part, i) =>
                  i % 2 === 0 ? (
                    part
                  ) : (
                    <strong key={i} className="font-semibold text-foreground">
                      {part}
                    </strong>
                  )
                )}
              </p>
            );
          })}
        </motion.article>

        {/* Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 pt-8 border-t border-border"
        >
          <div className="flex flex-wrap gap-2">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-secondary/50 border border-border rounded-full text-sm font-medium text-foreground hover:bg-accent transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Share Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 p-6 bg-secondary/30 rounded-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">
                Enjoyed this article?
              </h3>
              <p className="text-sm text-muted-foreground">
                Share it with your network!
              </p>
            </div>
            <Button variant="outline" className="gap-2">
              <Share2 className="h-4 w-4" />
              Share
            </Button>
          </div>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 flex justify-center"
        >
          <Button
            variant="default"
            onClick={() => router.push("/#blog")}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Articles
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
