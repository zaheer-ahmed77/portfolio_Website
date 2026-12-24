export type BlogSection = { heading: string; paragraphs: string[]; code?: { lang: string; title?: string; snippet: string }; list?: string[] };
export type BlogArticle = { slug: string; title: string; description: string; tags: string[]; date: string; intro: string; sections: BlogSection[]; takeaways: string[] };
export const ARTICLES_B: BlogArticle[] = [
  {
    "slug": "auth-postgres-prisma-production-patterns",
    "title": "Auth, Postgres and Prisma in Production: Patterns That Don't Break at 3 A.M.",
    "description": "Auth, Postgres and Prisma in production: Clerk webhooks, connection pooling, safe migrations and Neon serverless patterns that survive real traffic.",
    "tags": [
      "PostgreSQL",
      "Prisma",
      "Authentication",
      "Next.js",
      "Backend"
    ],
    "date": "2026-11-24",
    "intro": "The first production incident on my multi-model AI platform was not the AI. It was Postgres refusing connections because every serverless invocation opened its own pool, and my auth webhook had quietly created duplicate users for a week. This is the setup I wish I had shipped on day one.",
    "sections": [
      {
        "heading": "Treat your auth provider as an identity source, not your user table",
        "paragraphs": [
          "When you use Clerk, Auth0, or any hosted auth, the provider owns credentials, sessions, and MFA. Your database still needs a user row, because everything you care about — projects, subscriptions, usage limits, audit logs — has foreign keys. The mistake is treating the provider's user ID as if it were your primary key and scattering it through every table. When you eventually migrate providers, or add a second sign-in method, that decision becomes a data migration across your whole schema.",
          "Keep a boring internal users table with your own UUID primary key and a unique clerk_id column. Every other table references your UUID. The provider ID lives in exactly one place, so swapping providers becomes an update to one column and a login-flow change, not a rewrite. It also gives you somewhere to store product-level fields the provider should not own: plan, onboarding state, soft-delete flags, and internal notes.",
          "Sync that table with webhooks, but assume webhooks will be delivered twice, out of order, and occasionally not at all. Clerk sends user.created, user.updated, and user.deleted; your handler must be idempotent. An upsert keyed on clerk_id handles duplicates. For ordering, compare the event timestamp against a stored updated_at and ignore stale events. And because a missed webhook means a real user who cannot load their dashboard, add a lazy fallback: on the first authenticated request, if no local row exists, create it from the session claims. Webhooks keep data fresh; the lazy path guarantees correctness."
        ]
      },
      {
        "heading": "Verify webhooks like an attacker is reading your code",
        "paragraphs": [
          "A webhook endpoint is a public URL that writes to your database. If you skip signature verification because it worked in testing, anyone who finds the URL can create or delete users. Clerk signs payloads with Svix; verify the signature against the raw request body before you parse anything. The raw body part matters — if your framework parses JSON first and you re-serialize it, the signature check will fail intermittently and you will be tempted to disable it. Read the raw text, verify, then parse.",
          "Return 200 quickly and do slow work after responding, or push it to a queue. Providers retry on timeouts, and a handler that sends a welcome email, provisions a workspace, and seeds sample data before responding will eventually time out and get retried, which is exactly how duplicate workspaces are born. Make each side effect idempotent too: provisioning should check for an existing workspace before creating one, keyed on something stable like the user ID."
        ]
      },
      {
        "heading": "Connection pooling is where serverless Postgres goes to die",
        "paragraphs": [
          "Postgres handles a limited number of connections, and each connection costs real memory on the server. A traditional long-lived Node server opens a pool of ten connections and reuses them forever. Serverless flips this: every concurrent invocation is a fresh process that wants its own pool. Fifty concurrent requests with a pool of ten each is five hundred attempted connections, and Postgres starts rejecting them long before that. The error your users see is a generic 500; the error in your logs is 'too many clients already'.",
          "There are two fixes and you usually need both. First, shrink the per-instance pool. In a serverless function, a pool larger than one or two is mostly waste, because a single invocation rarely runs many queries truly in parallel. With Prisma, set connection_limit=1 in the database URL for serverless deployments. Second, put a pooler between your app and Postgres. Neon provides a pooled connection string through PgBouncer; Supabase offers Supavisor. Your app talks to the pooler with many cheap connections, and the pooler multiplexes them onto a small number of real Postgres connections.",
          "One warning that bites people: PgBouncer in transaction mode does not support session-level features like prepared statements across transactions or advisory locks held across queries. Prisma handles this if you add pgbouncer=true to the connection string, which disables prepared statements. Keep two URLs in your environment — a pooled one for the running app and a direct one for migrations, because migration tools need session features the pooler blocks."
        ],
        "code": {
          "lang": "bash",
          "title": ".env — pooled for the app, direct for migrations",
          "snippet": "# App runtime: through the pooler, tiny per-instance pool\nDATABASE_URL=\"postgresql://user:pass@ep-xxx-pooler.region.aws.neon.tech/db?sslmode=require&pgbouncer=true&connection_limit=1\"\n\n# Migrations only: direct connection, no pooler\nDIRECT_URL=\"postgresql://user:pass@ep-xxx.region.aws.neon.tech/db?sslmode=require\""
        }
      },
      {
        "heading": "Migrations: expand, migrate, contract",
        "paragraphs": [
          "The migration that breaks production is almost never the one that adds a column. It is the one that renames or drops a column while the old version of your code is still running during a rolling deploy. For a few minutes, old and new code share one database. If the migration removes something the old code reads, those minutes are an outage.",
          "The safe pattern is expand, migrate, contract. First expand: add the new column or table, deploy code that writes to both old and new. Then migrate: backfill historical rows in batches, not one giant UPDATE that locks the table. Finally contract: once the new code is fully deployed and verified, drop the old column in a later release. Yes, it is three deploys instead of one. It is also how you rename a column at noon without anyone noticing.",
          "With Prisma, use prisma migrate deploy in CI or your release pipeline, never migrate dev against production, and review the generated SQL before it ships. Prisma is good, but it will happily generate a DROP COLUMN if you rename a field in the schema without telling it. Read the SQL. Also make backfills resumable and batched by primary key range, so a failure halfway through does not leave you guessing which rows were processed."
        ]
      },
      {
        "heading": "Transactions, and the N+1 queries Prisma hides from you",
        "paragraphs": [
          "Prisma makes relations feel free, which is how you end up with a dashboard endpoint running two hundred queries. The include option generates efficient joins for one level, but nested includes inside a loop, or calling a query per row to fetch a related record, quietly multiplies round trips. Turn on query logging in development and look at the count per request. If a page issues more queries than it has sections, something is wrong.",
          "For writes that must succeed or fail together — creating a user and their workspace, debiting credits and recording usage — use an interactive transaction with prisma.$transaction. Keep the transaction short: do your validation and external API calls before opening it, because a transaction holds a connection and row locks for its whole lifetime. Calling a payment provider inside a transaction is how you get lock contention that looks like a database problem but is actually your code holding the door shut.",
          "Also be deliberate about select. Fetching entire rows with large JSON or text columns on list endpoints wastes bandwidth and memory. Selecting only the fields the UI needs is a one-line change that frequently cuts response times more than any index."
        ],
        "code": {
          "lang": "typescript",
          "title": "Atomic signup provisioning, no external calls inside",
          "snippet": "const workspace = await prisma.$transaction(async (tx) => {\n  const user = await tx.user.upsert({\n    where: { clerkId },\n    update: {},\n    create: { clerkId, email },\n  });\n  return tx.workspace.upsert({\n    where: { ownerId: user.id },\n    update: {},\n    create: { ownerId: user.id, name: \"Personal\" },\n  });\n});"
        }
      },
      {
        "heading": "Indexes and the queries you actually run",
        "paragraphs": [
          "Every foreign key you filter or join on needs an index; Postgres does not create them automatically. The classic slow endpoint is a list filtered by user_id and ordered by created_at, scanning a growing table because the composite index does not exist. Add indexes that match your real query shapes: equality columns first, then the sort column. Prisma's @@index makes this a schema change plus a migration, which is exactly the right level of friction.",
          "When something is slow, do not guess. Run EXPLAIN ANALYZE on the actual query with realistic data volume and read whether it is doing a sequential scan, how many rows it estimates versus returns, and where time actually goes. A query that is fast on your laptop with fifty rows can be a table scan in production with five hundred thousand. Seed a staging database with production-like volume before you trust any performance conclusion."
        ]
      },
      {
        "heading": "The boring checklist that prevents 3 A.M. pages",
        "paragraphs": [
          "None of this is clever, and that is the point. Production stability comes from a short list of unglamorous decisions made early: your own user IDs, idempotent webhooks with signature verification, a pooler with a tiny per-instance pool, expand-migrate-contract for schema changes, batched backfills, indexes on foreign keys, and query logging you actually read.",
          "Add two operational habits: automated backups with a restore you have personally tested, and alerts on connection count and slow queries — by the time users see 500s, the database has been struggling for a while."
        ],
        "list": [
          "Internal UUID primary keys; provider IDs in one unique column",
          "Idempotent, signature-verified webhooks plus a lazy-create fallback",
          "Pooled connection string for the app, direct URL for migrations",
          "connection_limit=1 per serverless instance",
          "Expand, migrate, contract for every destructive schema change",
          "Tested restore, not just enabled backups"
        ]
      }
    ],
    "takeaways": [
      "Own your user table and IDs; treat Clerk/Auth0 as an identity source synced by idempotent, verified webhooks.",
      "Serverless plus Postgres requires a pooler and connection_limit=1, or concurrency will exhaust connections.",
      "Use expand-migrate-contract so old and new code can share the database during deploys.",
      "Read generated migration SQL, batch backfills, and never edit an applied migration.",
      "Index foreign keys and real query shapes; confirm with EXPLAIN ANALYZE at production-like volume."
    ]
  },
  {
    "slug": "system-design-for-ai-applications",
    "title": "System Design for AI Applications: Latency, Cost and Caching Under Real Load",
    "description": "System design for AI applications: manage LLM latency, token cost and caching with streaming, queues, model routing and budgets that hold under load.",
    "tags": [
      "System Design",
      "AI",
      "LLM",
      "Architecture",
      "Performance"
    ],
    "date": "2026-12-02",
    "intro": "A demo AI app answers in two seconds and costs almost nothing. The same app with real users queues behind one slow provider, burns its monthly budget in a weekend, and times out on the exact requests users care about. The gap between those two systems is design, not models.",
    "sections": [
      {
        "heading": "Latency is a budget, and the model is only one line item",
        "paragraphs": [
          "When a user sends a prompt, the clock includes your auth check, database reads, embedding the query, vector search, assembling context, the model call itself, and rendering. Teams obsess over model speed while their own stack adds seconds: a cold serverless start, three sequential database queries, and a vector search against an unindexed collection. Profile the whole path first. In my AI platform, trimming our own overhead mattered as much as choosing a faster model.",
          "Stream the response. Time to first token is what users perceive; total generation time matters far less when text is visibly flowing. Streaming also changes your timeout math, because a connection producing tokens is alive, while a silent thirty-second request looks dead to proxies, load balancers, and users alike. If your provider supports streaming and you are not using it for chat-shaped features, that is the highest-value change available to you.",
          "Set explicit timeouts per stage and a total deadline per request. A retrieval step that hangs should fail fast and let the model answer without context, or return a clear error, rather than consuming the entire request budget. Deadlines also protect you from retry storms: if the deadline has passed, do not retry."
        ]
      },
      {
        "heading": "Route by difficulty, not by habit",
        "paragraphs": [
          "Not every request deserves your most expensive model. Classification, extraction, summarization of short text, and formatting are tasks small models do well at a fraction of the cost and latency. Reserve the frontier model for reasoning-heavy work: multi-step planning, complex code, nuanced analysis. A simple router — rules first, a cheap classifier later if needed — typically moves the majority of traffic to the small model without users noticing.",
          "Make the routing decision observable. Log which model handled each request, the token counts, latency, and cost, tagged by feature. Without that data, cost discussions are opinions. With it, you can say precisely which feature, which user segment, and which prompt template is spending the money, and you can test a cheaper model on real traffic with confidence.",
          "Also plan for provider failure as a normal event. Rate limits, regional outages, and deprecations happen. A fallback chain — primary model, secondary provider, then a graceful degraded response — turns an outage into a slightly worse answer. Implement it before you need it, because the middle of an incident is a bad time to discover your abstraction layer leaks provider-specific types everywhere."
        ],
        "code": {
          "lang": "typescript",
          "title": "A small, honest model router",
          "snippet": "type Task = \"classify\" | \"extract\" | \"chat\" | \"reason\";\n\nconst ROUTES: Record<Task, string[]> = {\n  classify: [\"gpt-4o-mini\", \"gemini-flash\"],\n  extract: [\"gpt-4o-mini\", \"gemini-flash\"],\n  chat: [\"gpt-4o-mini\", \"llama-3.3-70b\"],\n  reason: [\"gpt-4o\", \"gemini-pro\", \"gpt-4o-mini\"],\n};\n\nasync function complete(task: Task, prompt: string) {\n  let lastError: unknown;\n  for (const model of ROUTES[task]) {\n    try {\n      return await callModel(model, prompt, { timeoutMs: 20_000 });\n    } catch (err) {\n      lastError = err; // fall through to the next provider\n    }\n  }\n  throw lastError;\n}"
        }
      },
      {
        "heading": "Caching: the cheapest token is the one you never buy",
        "paragraphs": [
          "AI workloads have more cacheable surface than people expect. Embeddings for the same document never change until the document does; cache them by content hash. Retrieval results for identical or near-identical queries can be cached briefly. System prompts and static context benefit from provider-side prompt caching, which several APIs now support — structure your prompt so the stable prefix comes first and the variable user content last, or the cache never hits.",
          "Exact-match response caching works for deterministic tasks: classification, extraction, translation of fixed strings, generated summaries of unchanged content. Key the cache on a hash of model, prompt template version, and input. Include the template version, or you will serve answers from last month's prompt and debug ghosts. For chat, exact caching rarely hits, but semantic caching — reusing answers for sufficiently similar questions — can, at the cost of occasionally answering a question the user did not quite ask. Use it only where a near-miss answer is acceptable, and set the similarity threshold conservatively.",
          "Cache invalidation deserves the same discipline as any other cache. Time-based expiry is the simple default; event-based invalidation when source documents change is better for RAG. What you must not do is cache without a key strategy and hope. An unbounded, unversioned cache in an AI app becomes a source of stale, wrong answers that nobody can reproduce."
        ]
      },
      {
        "heading": "Queues for anything that is not a conversation",
        "paragraphs": [
          "Document ingestion, embedding pipelines, report generation, batch classification, image analysis — none of these belong in a request-response cycle. They are slow, retryable, and bursty. Put them on a queue with a worker, report progress, and notify on completion. In the medical imaging work I have done, analysis that takes tens of seconds is acceptable as a tracked job with a status; the same wait inside an HTTP request is a timeout and a lost result.",
          "Queues also give you backpressure, which is cost control in disguise. When a user uploads five hundred documents, the queue absorbs the spike and processes at the rate your provider limits and budget allow, instead of firing five hundred concurrent API calls and hitting rate limits or a billing surprise. Per-user concurrency limits and fair scheduling stop one heavy user from starving everyone else.",
          "Design jobs to be idempotent and resumable. A worker that dies halfway through embedding a document should restart from a checkpoint, not from zero, and re-running a job should not duplicate rows. Store job state in your database, not only in the queue, so users can see status after a refresh and you can debug failures without spelunking logs."
        ]
      },
      {
        "heading": "Cost controls that work before the invoice arrives",
        "paragraphs": [
          "Token cost is a product decision disguised as an infrastructure bill. Cap context size per feature; a RAG pipeline that stuffs twenty chunks into every prompt pays for twenty chunks on every request, including the ones where three would do. Measure retrieval quality against chunk count and pick the knee of the curve, not the maximum. Truncate conversation history with summarization instead of replaying the entire thread forever.",
          "Enforce budgets in code: per-user daily token limits, per-feature caps, and a global kill switch that degrades to a cheaper model when spend crosses a threshold. Alert at fifty and eighty percent of monthly budget, not after it is spent. These controls feel unglamorous until the day a loop in someone's integration, or a scraper hitting your public demo, tries to spend your runway.",
          "Finally, track unit economics per feature: cost per active user, cost per completed task. A feature that costs more per use than users will ever pay for is not a scaling problem, it is a product problem, and you want to learn that from a dashboard rather than from a finance meeting."
        ],
        "list": [
          "Stream responses; optimize time to first token",
          "Route easy tasks to small models, log cost per request",
          "Cache embeddings, retrieval, and deterministic responses with versioned keys",
          "Queue all non-conversational work with idempotent, resumable jobs",
          "Per-user and per-feature token budgets with alerts before the cap"
        ]
      },
      {
        "heading": "Evaluate like an engineer, not a fan",
        "paragraphs": [
          "Every change to a prompt, model, or retrieval setting is a behavior change, and behavior changes need tests. Build a small golden dataset: representative inputs with expected properties of the output, not exact strings. Run it before deploying prompt changes. You do not need an elaborate eval platform to start; fifty well-chosen cases and a script beat vibes, and they catch the regression where a prompt tweak that helps one case quietly breaks five others.",
          "Log production failures into that dataset. When a user reports a bad answer, that input becomes a test case. Over months, your eval set becomes a map of everything your system has ever gotten wrong, which is the most valuable artifact an AI team owns — more valuable than any individual prompt."
        ]
      }
    ],
    "takeaways": [
      "Budget latency across the whole path, stream tokens, and set per-stage timeouts with a total deadline.",
      "Route by task difficulty and keep a provider fallback chain; log model, tokens, latency, and cost per request.",
      "Cache embeddings, retrieval, prompt prefixes, and deterministic responses with versioned keys.",
      "Move non-conversational AI work to idempotent queues for backpressure and cost control.",
      "Enforce token budgets in code and maintain a golden eval set fed by real failures."
    ]
  },
  {
    "slug": "typescript-patterns-senior-engineers",
    "title": "TypeScript Patterns Senior Engineers Actually Use Every Day",
    "description": "TypeScript patterns senior engineers use daily: discriminated unions, satisfies, branded types, the Result pattern and Zod validation at boundaries.",
    "tags": [
      "TypeScript",
      "Software Design",
      "Zod",
      "Code Quality"
    ],
    "date": "2026-12-08",
    "intro": "Most TypeScript code I review uses the language as JavaScript with annotations. The senior engineers I learn from use it differently: they make invalid states unrepresentable, validate exactly once at the boundary, and let the compiler do the code review. These are the patterns that earn their keep daily.",
    "sections": [
      {
        "heading": "Discriminated unions: model states, not flags",
        "paragraphs": [
          "The classic bug factory is an object with optional fields and boolean flags: isLoading, isError, data, error — four fields, sixteen combinations, most of them nonsense. Can you be loading and have an error? Have data and be loading? The type allows all of it, so every consumer writes defensive checks, and some combinations slip through to production as blank screens.",
          "A discriminated union replaces flags with a status field whose value determines the rest of the shape. Loading has no data. Success has data and no error. Error has an error and no data. The compiler narrows the type inside each branch, so accessing data in the loading branch is a compile error, not a runtime surprise. Pair it with an exhaustive switch and a never check in the default case, and adding a new state forces you to handle it everywhere it matters — the compiler becomes a checklist you cannot forget.",
          "This pattern scales beyond UI state. Payment results, job statuses, API responses, form states, websocket messages — anywhere a thing can be in one of several shapes, a union beats a bag of optionals. It is the single highest-leverage habit in TypeScript."
        ],
        "code": {
          "lang": "typescript",
          "title": "States the compiler can check",
          "snippet": "type AsyncState<T> =\n  | { status: \"loading\" }\n  | { status: \"error\"; error: string }\n  | { status: \"success\"; data: T };\n\nfunction render(state: AsyncState<User[]>) {\n  switch (state.status) {\n    case \"loading\": return \"Loading...\";\n    case \"error\": return state.error;\n    case \"success\": return state.data.map((u) => u.name).join(\", \");\n    default: {\n      const _exhaustive: never = state;\n      return _exhaustive;\n    }\n  }\n}"
        }
      },
      {
        "heading": "satisfies: check the shape without widening it",
        "paragraphs": [
          "Annotating a config object with a type widens it: literal values become string, and you lose autocomplete and exact keys downstream. Using as const keeps literals but skips checking that the object actually matches the required shape, so a typo'd key sails through. satisfies gives you both — it validates the value against a type while preserving the literal inferred type.",
          "I reach for it in route tables, theme tokens, feature-flag definitions, and model routing configs. The config is checked at definition time, and consumers still see the exact keys and literal values. It is a small operator that removes a whole category of 'why is this string not assignable' friction, and it makes refactoring configs noticeably safer because invalid entries fail where they are written."
        ]
      },
      {
        "heading": "Branded types: stop passing the wrong ID",
        "paragraphs": [
          "Every codebase has the bug where a user ID was passed where a workspace ID belonged, and because both are strings, TypeScript said nothing. Branded types fix this by intersecting a primitive with a unique marker, so UserId and WorkspaceId are distinct types that cannot be assigned to each other accidentally. You create them through a constructor function at the boundary where the raw string enters your system, and from then on the compiler tracks which kind of ID you are holding.",
          "The same trick works for units and validated strings: Milliseconds versus Seconds, EmailAddress versus string, SanitizedHtml versus string. The cost is a few lines of type definitions and some casting at boundaries. The payoff is that an entire class of mix-up bugs becomes compile errors. In a codebase with many entity types, this pays for itself within weeks."
        ],
        "code": {
          "lang": "typescript",
          "title": "IDs that cannot be mixed up",
          "snippet": "type Brand<T, B> = T & { readonly __brand: B };\ntype UserId = Brand<string, \"UserId\">;\ntype WorkspaceId = Brand<string, \"WorkspaceId\">;\n\nconst userId = (raw: string): UserId => raw as UserId;\nconst workspaceId = (raw: string): WorkspaceId => raw as WorkspaceId;\n\nfunction loadWorkspace(id: WorkspaceId) { /* ... */ }\n\nloadWorkspace(workspaceId(req.params.id)); // ok\n// loadWorkspace(userId(req.params.id));    // compile error"
        }
      },
      {
        "heading": "The Result pattern for expected failures",
        "paragraphs": [
          "Exceptions are for exceptional things. A validation failure, a not-found record, a declined payment — these are normal outcomes your code must handle, and throwing for them hides the failure path from the type signature. Callers cannot tell from the function type that it might blow up, so they forget the try/catch, and the error surfaces three layers up as a 500.",
          "Returning a Result — a discriminated union of ok with a value, or err with a typed error — makes failure part of the contract. Callers must handle both branches before they can touch the value, and the error type documents exactly what can go wrong. I use this at service boundaries: parsing, external API calls, business rules. Inside a function, early returns keep it readable; the pattern only becomes painful if you try to build a full functional pipeline, which you do not need.",
          "Keep exceptions for genuinely unexpected failures — bugs, invariant violations, infrastructure collapse — and let those propagate to a top-level handler that logs and returns a clean error. The split makes code review easier too: if a function returns a Result, its failure modes are visible in the diff."
        ]
      },
      {
        "heading": "Validate once at the boundary with Zod, then trust your types",
        "paragraphs": [
          "TypeScript types vanish at runtime. Data from HTTP requests, environment variables, webhooks, queues, and third-party APIs is untyped no matter what your annotations claim. The senior pattern is to validate exactly once, at the boundary where data enters, using a schema library like Zod, and to derive the TypeScript type from the schema with z.infer so the runtime check and the compile-time type can never drift apart.",
          "After that boundary, trust the type. Do not re-validate the same object in every function, and do not sprinkle defensive optional chaining through business logic to appease uncertainty that should have been resolved at the edge. This one decision — parse, don't validate, and parse at the edge — is what makes the inside of a codebase feel clean. It also gives you excellent error messages for free, because Zod tells you which field failed and why, which your API can return directly to clients.",
          "Apply the same to environment variables. Parse process.env through a schema at startup and crash immediately with a readable message if something is missing. Discovering a missing API key at deploy time is a thirty-second fix; discovering it from a user-facing error at midnight is an incident."
        ],
        "code": {
          "lang": "typescript",
          "title": "One schema, runtime check plus static type",
          "snippet": "import { z } from \"zod\";\n\nconst CreateProject = z.object({\n  name: z.string().min(1).max(80),\n  visibility: z.enum([\"private\", \"public\"]).default(\"private\"),\n  tags: z.array(z.string()).max(10).default([]),\n});\ntype CreateProject = z.infer<typeof CreateProject>;\n\nexport async function POST(req: Request) {\n  const parsed = CreateProject.safeParse(await req.json());\n  if (!parsed.success) {\n    return Response.json({ errors: parsed.error.issues }, { status: 400 });\n  }\n  const input: CreateProject = parsed.data; // trusted from here on\n  // ...\n}"
        }
      },
      {
        "heading": "Small habits that compound",
        "paragraphs": [
          "A few more patterns show up daily. Use unknown instead of any for untrusted data, forcing a check before use. Prefer readonly arrays and properties for data that should not mutate, especially function parameters, so callers know their input is safe. Use Record with a union key type for exhaustive maps — a lookup table keyed by every status value will fail to compile when a new status is added and not handled, which is exactly what you want.",
          "Use template literal types sparingly for things like route patterns or event names, where they catch typos. Reach for generics when a function genuinely works over many types, and resist them when a concrete type would be clearer; an over-general utility that nobody can read is worse than three simple functions. And keep strict mode on, including noUncheckedIndexedAccess if your team can tolerate it — array access returning T or undefined is annoying precisely because it is true.",
          "None of these patterns require a framework or a rewrite. Adopt them one boundary, one union, one branded ID at a time, in the code you are already touching. Within a few months the compiler starts catching the bugs your tests used to miss, and that is when TypeScript stops feeling like overhead and starts feeling like a second reviewer who never sleeps."
        ],
        "list": [
          "Discriminated unions with exhaustive switches for state",
          "satisfies for configs that need checking and literal types",
          "Branded types for IDs, units, and validated strings",
          "Result returns for expected failures, exceptions for bugs",
          "Zod schemas at every boundary, types derived with z.infer"
        ]
      }
    ],
    "takeaways": [
      "Model state as discriminated unions so invalid combinations cannot compile.",
      "Use satisfies to validate configs without widening literal types.",
      "Brand IDs and units so mix-ups become compile errors, not production bugs.",
      "Return Result types for expected failures; reserve exceptions for the unexpected.",
      "Validate once at the boundary with Zod and derive types from the schema."
    ]
  },
  {
    "slug": "docker-nginx-node-deployment",
    "title": "Deploying Node.js with Docker and Nginx: The Boring Setup That Just Works",
    "description": "Deploying Node.js with Docker and Nginx: multi-stage builds, reverse proxy, HTTPS, health checks and zero-downtime restarts in a boring, reliable setup.",
    "tags": [
      "Docker",
      "Nginx",
      "Node.js",
      "DevOps",
      "Deployment"
    ],
    "date": "2026-12-16",
    "intro": "I have deployed Node apps on Kubernetes, on serverless platforms, and on a single five-dollar VPS with Docker and Nginx. For most products, the VPS setup wins on cost, debuggability, and sleep. Here is the exact boring configuration I reuse, and the failure modes it quietly prevents.",
    "sections": [
      {
        "heading": "Why boring wins",
        "paragraphs": [
          "Managed platforms are excellent until the bill, the cold starts, or the platform-specific limits start shaping your architecture. A single server running Docker gives you predictable performance, full control over networking and logs, and a monthly cost that rounds to zero. The trade-off is that you own updates, backups, and monitoring — which is precisely why the setup must be boring enough to maintain in an hour a month.",
          "Boring means: one Dockerfile that builds a small production image, one Compose file describing the app and its dependencies, Nginx as the only public-facing process handling TLS and static files, and a deploy script that is a git pull and two commands. Every additional moving part must justify itself against the question: will I remember how this works at 3 A.M. in eight months?"
        ]
      },
      {
        "heading": "A Dockerfile that produces small, safe images",
        "paragraphs": [
          "Use a multi-stage build. The first stage installs all dependencies and compiles TypeScript; the final stage copies only production dependencies and built output onto a slim Node base. This routinely cuts image size by two thirds, which makes deploys faster and reduces the attack surface. Pin the Node version to a specific release line so a base-image update never surprises you on deploy day.",
          "Run as a non-root user. The official Node image ships one; a two-line USER instruction means a compromised app process cannot write outside its directories or escalate trivially. Copy package files and install dependencies before copying source code, so Docker layer caching skips the install step when only your code changed — this alone turns rebuilds from minutes into seconds.",
          "Add a .dockerignore that excludes node_modules, .git, test files, and local env files. Without it, your build context ships your entire working directory to the daemon and, worse, a local .env can end up baked into an image layer. Secrets belong in environment variables injected at runtime, never in the image."
        ],
        "code": {
          "lang": "dockerfile",
          "title": "Multi-stage Node image",
          "snippet": "FROM node:22-slim AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build && npm prune --omit=dev\n\nFROM node:22-slim\nWORKDIR /app\nENV NODE_ENV=production\nCOPY --from=build /app/node_modules ./node_modules\nCOPY --from=build /app/dist ./dist\nCOPY package*.json ./\nUSER node\nEXPOSE 3000\nHEALTHCHECK --interval=30s --timeout=3s \\\n  CMD node -e \"fetch('http://localhost:3000/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))\"\nCMD [\"node\", \"dist/server.js\"]"
        }
      },
      {
        "heading": "Nginx as the front door",
        "paragraphs": [
          "Nginx earns its place doing four jobs: terminating TLS, proxying to your app, serving static files directly, and absorbing malformed traffic before it reaches Node. Your app listens on localhost or a Docker network port that is never exposed publicly; the only open ports on the server are 80, 443, and SSH. That single decision removes a whole category of exposure.",
          "Set the proxy headers correctly — Host, X-Real-IP, X-Forwarded-For, X-Forwarded-Proto — or your app will generate wrong URLs, log the proxy's IP for every request, and break secure-cookie logic. If you use websockets or server-sent events, disable proxy buffering for those locations and raise the read timeout, or streaming responses will arrive in delayed chunks and you will debug your app for a problem that lives in the proxy.",
          "For HTTPS, Let's Encrypt with Certbot's Nginx plugin is the boring answer: automatic issuance and renewal, no manual certificate handling. Force HTTP to HTTPS redirects, enable HTTP/2, and add the standard security headers. Then test renewal once with a dry run, because an expired certificate is the most preventable outage in existence."
        ],
        "code": {
          "lang": "nginx",
          "title": "Reverse proxy with streaming-friendly settings",
          "snippet": "server {\n    listen 443 ssl http2;\n    server_name api.example.com;\n\n    ssl_certificate     /etc/letsencrypt/live/api.example.com/fullchain.pem;\n    ssl_certificate_key /etc/letsencrypt/live/api.example.com/privkey.pem;\n\n    location / {\n        proxy_pass http://127.0.0.1:3000;\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        proxy_set_header X-Forwarded-Proto $scheme;\n    }\n\n    location /events {\n        proxy_pass http://127.0.0.1:3000;\n        proxy_buffering off;\n        proxy_read_timeout 3600s;\n    }\n}"
        }
      },
      {
        "heading": "Compose, restarts, and graceful shutdown",
        "paragraphs": [
          "Docker Compose describes the app, database, and cache as services with restart policies, health checks, and named volumes for data. restart: unless-stopped means a crashed container or a rebooted server recovers without you. Health checks let Compose and your monitoring know the difference between a running process and a working app — expose a /health endpoint that checks database connectivity, not just process liveness, but keep it cheap and unauthenticated-safe.",
          "Handle SIGTERM in your Node app. On deploy, Docker sends SIGTERM and waits a grace period before SIGKILL. If your server stops accepting new connections, finishes in-flight requests, and closes database pools, deploys become invisible to users. If it ignores the signal, every deploy drops requests. This is ten lines of code that separate a professional deployment from a hopeful one.",
          "For near-zero-downtime deploys on one server, run two app containers behind Nginx upstreams and recreate them one at a time, or accept a few seconds of restart during low-traffic hours if your product allows it. Be honest about which you need. Most early products need reliability and simplicity far more than they need five nines."
        ]
      },
      {
        "heading": "Logs, backups, and the server you will forget",
        "paragraphs": [
          "Send logs to stdout and let Docker capture them, with log rotation configured so a chatty app cannot fill the disk — a full disk is the classic self-inflicted VPS outage. Set max-size and max-file in the Compose logging options. Ship logs somewhere off the server if the product matters, even a simple aggregation service, because debugging an incident from a dead server's local logs is impossible.",
          "Back up the database off-server on a schedule, and test restoring it. A nightly pg_dump copied to object storage with a week of retention covers most disasters for a small product. Also snapshot the server configuration itself: your Compose file, Nginx config, and deploy script belong in git, so rebuilding the server is a clone and a script, not a memory exercise.",
          "Finally, automate the dull maintenance: unattended security updates for the OS, certificate renewal checks, disk-usage alerts, and an external uptime monitor that pings your health endpoint and messages you when it fails. The goal is a server that only asks for attention when something genuinely needs a human."
        ],
        "list": [
          "Multi-stage Dockerfile, non-root user, .dockerignore, no secrets in layers",
          "Only 80/443/SSH public; Node reachable only through Nginx",
          "Correct proxy headers; buffering off for streaming routes",
          "Health endpoint, restart policy, SIGTERM graceful shutdown",
          "Log rotation, off-server backups with tested restores, uptime alerts"
        ]
      },
      {
        "heading": "When to outgrow this setup",
        "paragraphs": [
          "This architecture comfortably serves most products to serious traffic levels, especially with Nginx caching static assets and a CDN in front. You outgrow it when you need multi-region presence, when a single server's failure is genuinely unacceptable, or when background workloads compete with request handling for the same CPU. Even then, the migration path is gentle: your app is already a container with environment-based config, which is exactly what every larger platform wants.",
          "Until that day, resist complexity that exists to impress other engineers. Your users experience uptime, speed, and features — not your orchestration layer. Boring infrastructure is a feature, and it compounds: every hour not spent babysitting deployment machinery is an hour spent on the product people actually pay for."
        ]
      }
    ],
    "takeaways": [
      "A single VPS with Docker and Nginx is predictable, cheap, and debuggable for most Node products.",
      "Multi-stage builds, non-root user, layer caching, and .dockerignore keep images small and safe.",
      "Nginx terminates TLS and proxies with correct headers; only 80/443/SSH are public.",
      "Health checks, restart policies, and SIGTERM handling make deploys and crashes uneventful.",
      "Rotate logs, back up off-server with tested restores, and alert on disk and uptime."
    ]
  },
  {
    "slug": "final-year-project-to-shipped-product",
    "title": "From Final-Year Project to Shipped Product: What Actually Gets Engineers Hired",
    "description": "Turn a final-year project into a shipped product: deployment, documentation, demos and storytelling that get software engineers hired after graduation.",
    "tags": [
      "Career",
      "Final Year Project",
      "Portfolio",
      "Software Engineering"
    ],
    "date": "2026-12-22",
    "intro": "Two students graduate with the same grades. One has a final-year project in a zip file and a slide deck; the other has a live URL, real users, and a story about what broke in production. I have been both, and the second version of me gets interviews. Here is how to make that transition deliberately.",
    "sections": [
      {
        "heading": "The uncomfortable truth about final-year projects",
        "paragraphs": [
          "Universities grade final-year projects on documentation, methodology, and whether the demo works on the day. Employers grade them on entirely different criteria: can this person ship software that other humans can use, maintain it, and explain their decisions? A project that only ever ran on your laptop, with a hardcoded database and a README that says 'run npm install', answers none of those questions.",
          "My own final-year work was a medical imaging system — MRI classification with explainability, a symptom risk model, a dashboard, PDF reports. As an academic project it was already substantial. It became a hiring asset only when it was deployed, reachable, documented like a product, and explainable in two minutes to someone who had never heard of a Swin Transformer. The engineering did not change. The packaging, reliability, and story did.",
          "This is good news. It means the highest-return work after your viva is not another feature. It is deployment, documentation, a demo path, and honest writing about trade-offs — a few weeks of effort that convert sunk academic work into career capital."
        ]
      },
      {
        "heading": "Deploy it like someone will actually use it",
        "paragraphs": [
          "A live URL changes every conversation. Recruiters click it. Interviewers open it before the call. Other engineers judge it in seconds. Deploy the frontend and backend somewhere real — a small VPS, a platform free tier, whatever fits — with HTTPS, a real domain or subdomain, and environment-based configuration instead of secrets in code. If your project needs a database, use a managed one with backups, not a file on your laptop.",
          "Make the first-run experience forgiving. Seed demo data, provide a demo account or a one-click guest mode, and ensure the landing page explains what the product does before asking anyone to sign up. Most visitors will give you thirty seconds. If those seconds are spent staring at a login form for a product they do not understand, they are gone, and so is the opportunity your project was supposed to create.",
          "Then keep it alive. A dead link during an interview is worse than no link, because it signals you do not maintain your work. Add a free uptime monitor, fix what breaks, and update dependencies occasionally. Maintenance is itself a hiring signal: it shows you treat software as a responsibility, not a submission."
        ]
      },
      {
        "heading": "Write the README and case study you wish every repo had",
        "paragraphs": [
          "Your repository README is a product page. Lead with what the system does and who it is for, a screenshot or short demo GIF, the live URL, and the architecture in a diagram or a few bullet points. Follow with how to run it locally in under five commands, the tech stack with reasons, and the interesting engineering problems you solved. Put the academic report in a docs folder for anyone who wants depth, but do not make it the front door.",
          "Then write one case-study article — on your portfolio blog, not just the repo — covering the problem, the constraints, the key decisions, what failed, and what you would do differently. Hiring managers read these. A thoughtful write-up of why you chose late fusion over early fusion, or how you handled class imbalance, demonstrates senior-level thinking more convincingly than any bullet list of technologies. This article you are reading exists for exactly that reason.",
          "Be honest about limitations. A section titled 'known limitations' that admits your model was evaluated on a limited dataset, or that your system is a research prototype and not a medical device, builds more trust than inflated claims. Engineers who can state their system's boundaries clearly are engineers you can trust with production."
        ]
      },
      {
        "heading": "Demo like a product manager, answer like an engineer",
        "paragraphs": [
          "Prepare a two-minute demo path and rehearse it until it is boring. Start from the user's problem, show the core flow working end to end, and end with the result that matters — a report generated, a prediction explained, a task completed. Record a short video version too, because live demos fail and because recruiters share videos internally in ways they never share slide decks.",
          "In interviews, expect the follow-up questions and welcome them: Why this architecture? What happens when the model is wrong? How would this scale to ten thousand users? What did you personally build versus your teammates? Prepare specific, honest answers with numbers where you have them — dataset size, accuracy with its caveats, latency, cost. Vague answers suggest you were a passenger on your own project; precise ones prove ownership.",
          "If your project was a team effort, say so clearly and claim your part precisely. Interviewers respect 'I built the API and the explainability pipeline; my teammate led model training' far more than a solo-hero story that collapses under one question."
        ]
      },
      {
        "heading": "Turn one project into a portfolio, not a graveyard",
        "paragraphs": [
          "One shipped product beats five abandoned repositories. After deploying your final-year project, build one or two smaller things that show range — in my case an AI platform and a medicine information app alongside the imaging work — and give each the same treatment: live URL, clean README, short write-up. A portfolio site that ties them together with your CV, contact details, and writing turns scattered work into a coherent professional identity.",
          "Write about what you build, in public, on your own site. Articles about production lessons, architecture decisions, and mistakes you fixed do three jobs at once: they help other engineers, they demonstrate communication skills employers explicitly screen for, and they make you findable when someone searches your name or your topics. Search visibility compounds; an article published during your final year can bring opportunities long after graduation.",
          "Contribute visibly where you can — a bug fix to a library you use, a helpful answer, a small open-source tool extracted from your project. The goal is a body of evidence that you are an engineer who finishes, ships, explains, and maintains. That evidence is what hiring decisions are actually made on."
        ],
        "list": [
          "Live URL with HTTPS, demo data, and a guest path that works in thirty seconds",
          "README as a product page: problem, screenshot, architecture, five-command setup",
          "One honest case-study article covering decisions, failures, and limitations",
          "A rehearsed two-minute demo plus a recorded video fallback",
          "Uptime monitoring and occasional maintenance so links never die"
        ]
      },
      {
        "heading": "What I would tell my final-year self",
        "paragraphs": [
          "Start the product thinking earlier. Choose a final-year topic you would be proud to show an employer, scope it so the core flow can be genuinely finished and deployed, and treat the last month as a launch: polish, documentation, demo, write-up. A smaller system that ships beats an ambitious one that only demos.",
          "And do not wait for permission or a job title to act like an engineer who ships. Deploy things. Write about them. Put your name on a domain and make it easy to find and contact you. The degree gets you considered; the shipped work gets you hired. Your final-year project is already most of the raw material — finish the job and turn it into a product."
        ]
      }
    ],
    "takeaways": [
      "Employers judge shipped, usable software — deploy your final-year project with a live URL and demo path.",
      "Treat the README as a product page and write one honest case study of decisions and limitations.",
      "Rehearse a two-minute demo, record a video fallback, and prepare precise answers about your role.",
      "Maintain what you ship; dead links during interviews destroy the signal you built.",
      "Publish writing on your own site so your name and work are findable long after graduation."
    ]
  }
];
