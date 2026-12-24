export type BlogSection = {
  heading: string;
  paragraphs: string[];
  code?: { lang: string; title?: string; snippet: string };
  list?: string[];
};

export type BlogArticle = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  date: string;
  intro: string;
  sections: BlogSection[];
  takeaways: string[];
};

export const ARTICLES_A: BlogArticle[] = [
  {
    slug: "multi-model-ai-agents-production",
    title: "Building Multi-Model AI Agents in Production: Routing GPT-4o, Gemini and Llama",
    description:
      "Multi-model AI agents in production: how to route between GPT-4o, Gemini and Llama with fallbacks, cost controls, latency budgets and real evals.",
    tags: ["AI Agents", "LLM Engineering", "Production Systems"],
    date: "2026-12-22",
    intro:
      "The first version of my multi-model AI platform sent every request to one flagship model, and it worked beautifully — until a provider outage turned the whole product into a spinner. Routing between GPT-4o, Gemini and Llama fixed the reliability problem, but only after I learned that model routing is a systems problem, not a prompt problem.",
    sections: [
      {
        heading: "Why one model is a single point of failure",
        paragraphs: [
          "Every LLM provider has bad days: rate limits tighten without warning, a region degrades, a model version gets deprecated, or pricing changes overnight. If your agent is hard-wired to one API, each of those events becomes your outage. I learned this the direct way — a single upstream failure took down chat, search and document Q&A at the same time, because all three features shared one client and one model.",
          "The second problem is quieter: cost and latency mismatch. A flagship model is wasted on classifying intent, rewriting a search query, or summarising a short paragraph. Those calls dominate request volume in most agents, so routing them to a smaller, faster model cuts both the bill and the p95 latency where users actually feel it. The flagship should earn its place on the requests that genuinely need deep reasoning, long context, or careful tool use.",
          "Multi-model does not mean calling three models for everything and voting. That triples cost and usually makes answers worse, because you now need a judge you trust more than the models themselves. It means each request goes to the cheapest model that can do that specific job well, with a tested fallback when that model fails.",
        ],
      },
      {
        heading: "Design the router around tasks, not models",
        paragraphs: [
          "The mistake I see most often is a router full of model names and if-statements scattered through feature code. Instead, define task types — intent classification, query rewriting, retrieval-grounded answering, code generation, long-form reasoning — and map each task to an ordered list of candidate models. Feature code asks for a task; the router owns the model choice. When a provider ships a better model, you change one mapping and re-run evals, instead of hunting through the codebase.",
          "Each candidate needs more than a name. Store its context limit, whether it supports tool calling and structured output reliably, its typical latency, and its price per million tokens in and out. Routing decisions made without that metadata are guesses. A model that is cheap per token but retries tool calls three times is not cheap.",
          "Keep the interface provider-agnostic from day one. Normalise messages, tool definitions, streaming chunks and usage reporting behind your own types, and write thin adapters per provider. The day you add a fourth provider — or self-host an open model like Llama — you will be glad the rest of the system never learned any provider's quirks.",
        ],
        code: {
          lang: "typescript",
          title: "Task-based routing table",
          snippet: `type TaskType =
  | "classify"
  | "rewrite-query"
  | "grounded-answer"
  | "deep-reasoning";

interface ModelCandidate {
  provider: "openai" | "google" | "groq";
  model: string;
  maxContext: number;
  supportsTools: boolean;
  inputPricePer1M: number;
  outputPricePer1M: number;
}

const ROUTES: Record<TaskType, ModelCandidate[]> = {
  classify: [
    { provider: "groq", model: "llama-3.3-70b-versatile", maxContext: 131072, supportsTools: true, inputPricePer1M: 0.59, outputPricePer1M: 0.79 },
    { provider: "google", model: "gemini-2.0-flash", maxContext: 1048576, supportsTools: true, inputPricePer1M: 0.1, outputPricePer1M: 0.4 },
  ],
  "rewrite-query": [
    { provider: "google", model: "gemini-2.0-flash", maxContext: 1048576, supportsTools: true, inputPricePer1M: 0.1, outputPricePer1M: 0.4 },
    { provider: "groq", model: "llama-3.3-70b-versatile", maxContext: 131072, supportsTools: true, inputPricePer1M: 0.59, outputPricePer1M: 0.79 },
  ],
  "grounded-answer": [
    { provider: "openai", model: "gpt-4o", maxContext: 128000, supportsTools: true, inputPricePer1M: 2.5, outputPricePer1M: 10 },
    { provider: "google", model: "gemini-2.0-pro", maxContext: 1048576, supportsTools: true, inputPricePer1M: 1.25, outputPricePer1M: 5 },
  ],
  "deep-reasoning": [
    { provider: "openai", model: "gpt-4o", maxContext: 128000, supportsTools: true, inputPricePer1M: 2.5, outputPricePer1M: 10 },
    { provider: "google", model: "gemini-2.0-pro", maxContext: 1048576, supportsTools: true, inputPricePer1M: 1.25, outputPricePer1M: 5 },
  ],
};`,
        },
      },
      {
        heading: "Fallbacks that do not make things worse",
        paragraphs: [
          "A fallback chain is only useful if it triggers on the right failures and stops on the wrong ones. Retry on timeouts, 429s and 5xx responses — those are provider problems. Do not retry on a 400 caused by your own malformed request; the next model will reject it too, and you will have paid three times to learn the same lesson. Classify errors before you retry them.",
          "Set a hard deadline for the whole request, not per attempt. If the user-facing budget is eight seconds and the first model burned six of them timing out, the fallback gets two seconds, not a fresh eight. Without a global deadline, fallback chains turn a slow provider into a very slow product, and streaming UIs sit half-rendered while retries pile up behind them.",
          "Streaming complicates fallback more than anything else. Once tokens have reached the user, you cannot silently restart on another model — the text would contradict itself mid-sentence. Decide your policy in advance: fall back freely before the first token, and after streaming starts, either finish with what you have or surface an honest error with a retry button. Pretending nothing happened is how agents produce incoherent answers that users screenshot.",
        ],
        list: [
          "Retry: timeouts, connection resets, HTTP 429 and 5xx from the provider.",
          "Never retry: validation errors, content-policy refusals, malformed tool schemas.",
          "One global deadline per request, shared across every attempt in the chain.",
          "Circuit-break a provider after repeated failures instead of paying timeout latency on every request.",
          "Log which model actually answered — you cannot debug quality complaints without it.",
        ],
      },
      {
        heading: "Cost and latency budgets per task",
        paragraphs: [
          "Track cost where it is incurred: per task, per model, per user. The usage object in every provider response gives you input and output tokens; multiply by your routing table prices and store it with the request log. Within a week you will know exactly which feature is eating the budget, and it is rarely the one you expected. In my platform, query rewriting and classification together outnumbered flagship calls by a wide margin, which is why they run on fast, cheap models.",
          "Latency needs the same treatment. Measure time-to-first-token separately from total generation time, because users perceive them differently: a fast first token with steady streaming feels responsive even when the full answer takes a while. Route interactive chat to models with low time-to-first-token, and let background jobs — summarisation, indexing, report generation — use slower, cheaper batch paths.",
          "Put ceilings in code, not in a spreadsheet. A per-user daily token budget, a maximum context size per task, and a cap on agent loop iterations will save you from the two classic incidents: the runaway tool loop that calls itself forty times, and the user who pastes a whole book into a chat box. Both will happen; the only question is whether they cost you cents or a month's budget.",
        ],
      },
      {
        heading: "Evals are what make routing safe",
        paragraphs: [
          "You cannot route confidently without knowing how each model performs on your tasks, and vendor benchmarks will not tell you. Build a small eval set from real traffic: fifty to two hundred representative requests per task, with expected behaviour written down — the right classification, the facts a grounded answer must contain, the tool it should call. Run every candidate model against the same set before it enters the routing table, and re-run it whenever a provider updates a model version.",
          "Score what matters per task. Classification needs exact-match accuracy. Grounded answering needs faithfulness to the retrieved context, which a strong judge model can score reasonably if you give it the source passages and a strict rubric. Tool use needs success rate and number of steps taken. A single blended score hides the exact regressions routing decisions depend on.",
          "Keep evals in CI, not in a notebook someone ran once. When a prompt changes, when a model is swapped, when a provider silently updates weights behind the same model name — the eval suite is what turns those events from surprises into diffs you can review. It does not need to be elaborate. It needs to run every time.",
        ],
      },
      {
        heading: "What I would do differently",
        paragraphs: [
          "I would build the router and the eval set before the second feature, not after the first outage. Retrofitting provider abstraction under live features is slower and riskier than starting with it, and the eval set is nearly free to collect while traffic is small and you still remember what correct behaviour looks like.",
          "I would also resist adding models for marketing reasons. Every model in the table is a dependency you must evaluate, monitor and keep prompts compatible with. Three well-understood models with tested fallbacks beat seven models nobody has measured. Add a model when it wins a task on your evals or removes a failure mode — not because it launched this week.",
        ],
      },
    ],
    takeaways: [
      "Route by task type, not by model name scattered through feature code.",
      "Fallbacks need error classification and one global deadline, or they amplify outages.",
      "Cheap fast models should handle classification and rewriting; save flagship models for reasoning.",
      "Track cost and time-to-first-token per task, per model, per user — then set ceilings in code.",
      "No model enters the routing table without passing your own eval set, re-run in CI.",
    ],
  },
  {
    slug: "rag-pipelines-that-actually-work",
    title: "RAG Pipelines That Actually Work: Chunking, Embeddings and Retrieval Tuning",
    description:
      "RAG pipelines that actually work: practical chunking, embedding choices, Pinecone hybrid search, reranking and the retrieval failure modes to fix first.",
    tags: ["RAG", "Vector Search", "LLM Engineering"],
    date: "2026-12-15",
    intro:
      "My first RAG demo answered questions from a PDF flawlessly in front of exactly one person: me, asking questions I already knew were in the document. Real users asked differently, retrieved the wrong chunks, and got confident nonsense. This is the tuning work that turned that demo into a system I trust.",
    sections: [
      {
        heading: "Retrieval quality is the product",
        paragraphs: [
          "In a retrieval-augmented generation system, the language model is the easy part. If the right passage is not in the context window, no prompt engineering will save the answer — the model will either refuse or, worse, improvise. Almost every RAG quality complaint I have debugged traced back to retrieval: the chunk was split in the wrong place, the embedding did not match the user's phrasing, or the top-k results were five near-duplicates of the same paragraph.",
          "That means you should instrument retrieval separately from generation. For a sample of real queries, log the retrieved chunks and judge one question only: was the information needed to answer present in the top results? That single metric — recall at k on your own queries — tells you where to work. If recall is poor, a bigger model just hallucinates more fluently.",
        ],
      },
      {
        heading: "Chunking: respect the document's structure",
        paragraphs: [
          "Fixed-size chunking with overlap is the default in every tutorial, and it is the first thing to outgrow. Splitting every 500 tokens slices tables in half, separates a heading from the paragraph it introduces, and strands list items away from the sentence that explains them. The embedding of a orphaned fragment matches almost nothing a user would ask.",
          "Chunk along the document's own structure instead: headings, sections, paragraphs, table rows with their headers repeated. Keep each chunk self-contained enough to make sense alone — prepend the document title and section heading to the chunk text before embedding, so a fragment about dosage limits still carries which medicine and which section it came from. In the medical information platform I built, that one change fixed a whole class of answers that cited the right fact about the wrong drug.",
          "Size is a trade-off, not a constant. Small chunks embed precisely and retrieve sharply, but may lack the surrounding context the model needs to answer. Large chunks carry context but dilute the embedding across topics. A practical pattern is parent-child retrieval: embed small child chunks for matching, then return the larger parent section to the model. You get precise retrieval and complete context, at the cost of storing both levels.",
        ],
        list: [
          "Split on headings and paragraphs first; fall back to size limits only inside long sections.",
          "Prepend title and section path to every chunk before embedding it.",
          "Keep tables intact, or repeat the header row in every chunk the table produces.",
          "Use overlap sparingly — it mostly creates near-duplicate results that crowd out diversity.",
          "Store source, page and section metadata on every chunk for citations and filtering.",
        ],
      },
      {
        heading: "Embeddings: match the model to the language of your users",
        paragraphs: [
          "Embedding models differ in ways benchmarks flatten. What matters is whether your users' phrasing lands near your documents' phrasing. Users ask how to reset a password; the manual says credential recovery procedure. A good embedding model bridges that gap, but only testing on your own query-document pairs tells you which model bridges yours.",
          "Build a small test set: thirty real questions, each with the chunk that should be retrieved. Measure how often the right chunk appears in the top five for each candidate embedding model. This takes an afternoon and prevents the expensive mistake of indexing a million vectors with a model that underperforms on your domain — re-embedding everything later is possible, but it is a migration, not a config change.",
          "Also decide your dimensionality and normalisation deliberately. Higher dimensions can help recall but cost storage and latency in your vector index; many modern models support truncated dimensions with modest quality loss. Whatever you choose, pin the model version in your index metadata. Mixing vectors from two embedding models in one index produces silently meaningless similarity scores.",
        ],
      },
      {
        heading: "Hybrid search and reranking in Pinecone",
        paragraphs: [
          "Dense vector search is excellent at meaning and poor at exact strings: product codes, error messages, drug names, function names. Keyword search is the opposite. Hybrid search — combining dense vectors with sparse BM25-style vectors and blending the scores — covers both, and in my experience it is the single highest-value upgrade after sane chunking. Pinecone supports sparse-dense hybrid indexes natively, with an alpha parameter controlling the blend.",
          "Tune alpha on your test set instead of accepting the default. Documentation-heavy corpora with lots of identifiers usually want more keyword weight; conversational support content usually wants more semantic weight. The right value is an empirical property of your data, and it can differ per collection.",
          "Then rerank. Retrieve a generous candidate set — fifty chunks — and pass them through a cross-encoder reranker that reads the query and each chunk together. Cross-encoders are too slow to run over a whole corpus but trivially fast over fifty candidates, and they consistently push the truly relevant chunk above the merely similar ones. Return the top five to eight reranked chunks to the model. More context than that mostly adds noise, cost and opportunities for the model to cite the wrong passage.",
        ],
        code: {
          lang: "typescript",
          title: "Hybrid query with metadata filters",
          snippet: `import { Pinecone } from "@pinecone-database/pinecone";

const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY! });
const index = pc.index("knowledge-base");

interface RetrievedChunk {
  id: string;
  text: string;
  source: string;
  score: number;
}

async function hybridSearch(
  denseVector: number[],
  sparseVector: { indices: number[]; values: number[] },
  namespace: string,
): Promise<RetrievedChunk[]> {
  const alpha = 0.7; // weight toward semantic search; tune on your eval set
  const scaledDense = denseVector.map((v) => v * alpha);
  const scaledSparse = {
    indices: sparseVector.indices,
    values: sparseVector.values.map((v) => v * (1 - alpha)),
  };

  const result = await index.namespace(namespace).query({
    vector: scaledDense,
    sparseVector: scaledSparse,
    topK: 50, // over-retrieve, then rerank down to what the model sees
    includeMetadata: true,
    filter: { status: { $eq: "published" } },
  });

  return (result.matches ?? []).map((m) => ({
    id: m.id,
    text: String(m.metadata?.text ?? ""),
    source: String(m.metadata?.source ?? "unknown"),
    score: m.score ?? 0,
  }));
}`,
        },
      },
      {
        heading: "Failure modes I check first",
        paragraphs: [
          "When answers go wrong, I check retrieval logs before touching prompts. The usual suspects: the correct chunk exists but ranks below near-duplicates, which reranking and deduplication fix; the chunk was never indexed because ingestion silently dropped a file type; metadata filters exclude the right namespace; or the user's question needs information from two documents and top-k returned five chunks from one of them. Each has a different fix, and none of them is a better system prompt.",
          "Stale indexes are the silent killer. Documents get updated, prices change, policies are revised — and the vector index happily serves last quarter's chunk with this quarter's confidence. Treat ingestion as a pipeline with versioning: every chunk carries a document version and updated-at timestamp, re-indexing replaces rather than appends, and deletions actually delete. If you cannot answer which version of a document a chunk came from, you cannot trust the citation.",
          "Finally, teach the system to say it does not know. If the best reranked score falls below a threshold you calibrated on your test set, the honest answer is that the knowledge base does not cover it — with a path to a human or a broader web search if your product allows. A RAG system that admits gaps earns more trust than one that always answers.",
        ],
      },
      {
        heading: "Measure, then tune one knob at a time",
        paragraphs: [
          "Every change in this article — chunking strategy, embedding model, alpha, reranker, top-k — should move a number you track. Keep the test set growing from real failed queries, because those are the cases your tuning must fix. Change one knob, re-run, keep or revert. RAG systems reward this discipline and punish vibes-based tuning, because the interactions between knobs are real: better chunking can make a previously tuned alpha wrong.",
          "The encouraging part is that the gains compound. Structure-aware chunks make embeddings sharper; sharper embeddings make hybrid search cleaner; cleaner candidates make reranking decisive. A pipeline tuned this way feels less like a demo and more like infrastructure — which is exactly what your users assumed it was all along.",
        ],
      },
    ],
    takeaways: [
      "Measure recall at k on real queries before touching prompts or models.",
      "Chunk on document structure and prepend title/section context to every chunk.",
      "Hybrid dense+sparse search fixes the exact-string blindness of pure vector search.",
      "Over-retrieve, rerank with a cross-encoder, and give the model five to eight chunks.",
      "Version your index, delete stale chunks, and let the system admit when it does not know.",
    ],
  },
  {
    slug: "explainable-ai-gradcam-shap",
    title: "Explainable AI in Practice: Grad-CAM and SHAP for Medical Imaging Models",
    description:
      "Explainable AI with Grad-CAM and SHAP: how to show clinicians where a medical imaging model looked and which symptoms moved its risk estimate.",
    tags: ["Explainable AI", "Medical Imaging", "Machine Learning"],
    date: "2026-12-08",
    intro:
      "A brain MRI classifier that outputs a tumour type with 95 percent confidence is useless to a clinician who cannot ask the obvious next question: why? On the NeuroMed project, Grad-CAM heatmaps and SHAP values were not decoration — they were the difference between a model output and something a doctor could interrogate.",
    sections: [
      {
        heading: "Accuracy is not trust",
        paragraphs: [
          "Medical models live or die on whether a clinician can sanity-check them. A prediction that arrives as a bare label forces the doctor to either trust it blindly or ignore it entirely, and responsible clinicians ignore it. Explainability tooling exists to close that gap: show where in the image the model found its evidence, and show which clinical inputs pushed the risk estimate up or down.",
          "Two techniques cover most of what you need, and they answer different questions. Grad-CAM explains a convolutional or transformer vision model's spatial attention — which regions of the scan drove the classification. SHAP explains a tabular or symptom-based model's feature contributions — how much each input moved the prediction away from the baseline. A multimodal system like NeuroMed needs both, because it fuses an imaging model with a clinical symptom model, and each half must justify itself separately before the fused answer means anything.",
        ],
      },
      {
        heading: "How Grad-CAM actually works",
        paragraphs: [
          "Grad-CAM — gradient-weighted class activation mapping — takes the gradient of the predicted class score with respect to the feature maps of the last convolutional layer. Averaging those gradients over each feature map gives an importance weight per channel; the weighted sum of the feature maps, passed through a ReLU, produces a coarse heatmap of the regions that supported the prediction. Upsample it to the input size, overlay it on the scan, and you can see whether the model attended to the lesion or to some artefact in the corner.",
          "The choice of layer matters. Too early and the heatmap shows edges and textures rather than pathology; too late and the spatial resolution is so coarse the blob covers half the brain. For classification backbones, the final convolutional block is the standard starting point, and you should visually verify heatmaps against known lesion locations on validation scans before showing them to anyone.",
          "Sanity checks are not optional. A heatmap that highlights the skull edge, the image border or a scanner annotation is telling you the model learned a shortcut — and that is valuable information, not an embarrassment to hide. I have seen heatmaps expose dataset leakage that accuracy numbers completely concealed. Run Grad-CAM over your validation set and look at the failures first.",
        ],
        code: {
          lang: "python",
          title: "Grad-CAM for a classification backbone",
          snippet: `import torch
import torch.nn.functional as F


def grad_cam(model, image, target_layer, class_idx=None):
    """Return a normalised heatmap for the predicted (or given) class."""
    activations = {}
    gradients = {}

    def forward_hook(module, inputs, output):
        activations["value"] = output.detach()

    def backward_hook(module, grad_input, grad_output):
        gradients["value"] = grad_output[0].detach()

    fwd = target_layer.register_forward_hook(forward_hook)
    bwd = target_layer.register_full_backward_hook(backward_hook)

    try:
        logits = model(image)
        if class_idx is None:
            class_idx = int(logits.argmax(dim=1).item())

        model.zero_grad()
        logits[0, class_idx].backward()

        acts = activations["value"]          # (1, C, H, W)
        grads = gradients["value"]           # (1, C, H, W)
        weights = grads.mean(dim=(2, 3), keepdim=True)
        cam = F.relu((weights * acts).sum(dim=1, keepdim=True))
        cam = F.interpolate(
            cam, size=image.shape[2:], mode="bilinear", align_corners=False
        )
        cam = cam[0, 0]
        cam = (cam - cam.min()) / (cam.max() - cam.min() + 1e-8)
        return cam.cpu().numpy(), class_idx
    finally:
        fwd.remove()
        bwd.remove()`,
        },
      },
      {
        heading: "SHAP for the clinical half of the model",
        paragraphs: [
          "Symptoms, age, history and lab values feed a very different kind of model, and spatial heatmaps say nothing about it. SHAP — SHapley Additive exPlanations — attributes a prediction to its input features using Shapley values from cooperative game theory: each feature is credited with its average marginal contribution across all feature combinations. The result is an additive explanation: baseline risk, plus each symptom's contribution, equals the model's output. That arithmetic is exactly what a clinician wants to audit.",
          "In practice, a waterfall or bar visualisation per patient works best: headache duration pushed risk up by this much, absence of seizures pulled it down by that much, age contributed a little. When a contribution looks clinically wrong — a symptom that should raise suspicion lowering the score — you have found either a data problem or a model that learned a spurious correlation. Either way, you found it before a patient did.",
          "Choose the right SHAP explainer for your model class. TreeExplainer is exact and fast for gradient-boosted trees; KernelExplainer is model-agnostic but slow and approximate; DeepExplainer suits neural networks. And be careful with correlated features: SHAP will happily split credit between two variables that measure nearly the same thing, so group obviously redundant inputs before interpreting individual values.",
        ],
      },
      {
        heading: "Fusing explanations, not just predictions",
        paragraphs: [
          "Multimodal systems fuse predictions — in NeuroMed's case, late fusion of the imaging model's class probabilities with a calibrated symptom-based risk score. The explanations must fuse just as carefully. Showing a heatmap and a SHAP chart side by side is a start, but the clinician also needs to know how much each modality contributed to the final number, and what happens when they disagree.",
          "Disagreement is the most important case to design for. If the imaging model is confident and the symptom model is not — or the reverse — the interface should say so plainly and lower the overall confidence rather than averaging the conflict away. Calibrated probabilities make this honest: a model that says 80 percent should be right about 80 percent of the time, which you verify with reliability diagrams on held-out data, not by trusting softmax outputs.",
          "Present explanations at the moment of decision, in the report the clinician already reads. In our system the heatmap, the top SHAP contributors and the fused probability with its confidence band all land in the generated PDF report. An explanation buried in a separate dashboard tab might as well not exist during a busy clinic.",
        ],
        list: [
          "Heatmap overlay on the original scan, with the predicted class and its probability.",
          "Top positive and negative SHAP contributors for the symptom model, in plain language.",
          "Each modality's contribution to the fused score, and an explicit flag when they disagree.",
          "Calibrated confidence — verified on held-out data, not raw softmax.",
          "A clear statement that the output supports, and does not replace, clinical judgement.",
        ],
      },
      {
        heading: "The limits you must be honest about",
        paragraphs: [
          "Grad-CAM shows where a model looked, not why it decided. A heatmap over the lesion is reassuring but not proof of correct reasoning; the model may attend to the right region for the wrong features. SHAP values describe the model's behaviour, not causal relationships in medicine — a symptom can receive credit because it correlates with the true driver in your dataset. Presenting either as ground truth about the patient is a category error with real consequences.",
          "Explanations can also be gamed by the model itself: methods exist that produce plausible heatmaps for wrong predictions. The defence is process, not a better visualisation — validate on external data, audit failure cases with clinicians, monitor for distribution shift after deployment, and keep a human firmly in the loop for any decision that affects care.",
          "Done honestly, explainability changes the conversation from trust me to check my work. That is the standard medical AI should be held to, and the tooling to meet it — Grad-CAM for images, SHAP for clinical features, calibration for probabilities — is mature, open and practical today.",
        ],
      },
    ],
    takeaways: [
      "Grad-CAM answers where the imaging model looked; SHAP answers which clinical features moved the score.",
      "Audit heatmaps on validation failures first — they expose shortcut learning accuracy hides.",
      "Fuse explanations with predictions, and surface modality disagreement instead of averaging it away.",
      "Calibrate probabilities on held-out data before showing confidence to a clinician.",
      "Explanations describe the model, not the patient — keep a human in the loop.",
    ],
  },
  {
    slug: "nextjs-hono-full-stack-architecture",
    title: "Next.js + Hono: A Full-Stack Architecture That Scales Past the Demo",
    description:
      "Next.js and Hono full-stack architecture: typed APIs, auth boundaries, database access, streaming AI responses and deployment that scales past the demo.",
    tags: ["Next.js", "Hono", "Full-Stack Architecture"],
    date: "2026-11-30",
    intro:
      "Every full-stack demo works until the second user arrives with a slow connection, an expired session and a request your API route was never shaped to handle. Pairing Next.js for the product surface with Hono for the API is the architecture I now reach for — here is how the pieces fit when the demo ends.",
    sections: [
      {
        heading: "Why split the frontend and the API at all",
        paragraphs: [
          "Next.js route handlers are fine for a contact form. They become painful when your API needs its own middleware chain, streaming responses, background jobs, websocket-adjacent behaviour, or consumers beyond your own frontend — a mobile app, a partner integration, a CLI. At that point a dedicated API framework stops being over-engineering and starts being the thing that keeps the frontend deployable independently of backend changes.",
          "Hono earns its place by being small, fast and runtime-portable. The same Hono app runs on Node, Bun, Cloudflare Workers or Deno with adapter swaps, its middleware model will feel familiar to anyone who has used Express, and its TypeScript support is first-class rather than bolted on. For an AI platform where API routes stream model responses and call vector databases, that portability and low overhead matter more than a batteries-included framework's opinions.",
          "The split also clarifies ownership. Next.js owns rendering, routing, SEO and the user experience. Hono owns business logic, auth verification, data access and integrations. When something breaks at 2 a.m., you know which side of the line to look on.",
        ],
      },
      {
        heading: "End-to-end types without code generation",
        paragraphs: [
          "The strongest argument for Hono in a TypeScript stack is its RPC client. Define routes with Zod validators, export the app type, and the frontend client infers request and response types directly from the server definition. Rename a field on the server and the frontend fails to compile — which is exactly when you want to find out, not in production with a user watching.",
          "Validation lives at the boundary. Every route declares its input schema; invalid requests are rejected with structured errors before business logic runs. This sounds basic, yet it eliminates an entire category of bugs where undefined values wander three layers deep before exploding. Treat all input as hostile, including input from your own frontend, because one day it will come from somewhere else.",
        ],
        code: {
          lang: "typescript",
          title: "Typed Hono route with Zod validation",
          snippet: `import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

const chatSchema = z.object({
  message: z.string().min(1).max(8000),
  conversationId: z.string().uuid().optional(),
  model: z.enum(["gpt-4o", "gemini-2.0-pro", "llama-3.3-70b"]).optional(),
});

const app = new Hono()
  .post("/chat", zValidator("json", chatSchema), async (c) => {
    const { message, conversationId, model } = c.req.valid("json");
    const userId = c.get("userId"); // set by auth middleware

    const reply = await chatService.respond({
      userId,
      message,
      conversationId,
      model,
    });

    return c.json({ reply, conversationId: reply.conversationId });
  })
  .get("/conversations", async (c) => {
    const userId = c.get("userId");
    const conversations = await chatService.listForUser(userId);
    return c.json({ conversations });
  });

export type AppType = typeof app;
export default app;`,
        },
      },
      {
        heading: "Auth at the boundary, authorisation in the service",
        paragraphs: [
          "Authentication — who is this user — belongs in middleware. Verify the session token or JWT once, attach the user identity to the request context, and reject unauthenticated calls before they reach a handler. With a provider like Clerk, that means verifying the token against the provider's keys on the API side, not trusting a user id the frontend sends you. The frontend is a suggestion; the API is the authority.",
          "Authorisation — may this user touch this resource — belongs in the service layer, next to the query. Every database lookup for user-owned data should be scoped by user id in the query itself, not fetched first and checked afterwards. Scoping in the query makes the insecure path impossible to write by accident, which matters more than any amount of careful reviewing.",
          "Keep the two concepts separate in code and in naming. Middleware that both authenticates and authorises becomes a tangle of route-specific exceptions within a month. A thin identity middleware plus explicit ownership checks in services stays readable as the API grows.",
        ],
      },
      {
        heading: "Data access and the boring parts that save you",
        paragraphs: [
          "Use an ORM or query builder with migrations you actually run in CI — Prisma with PostgreSQL is my default — and treat the schema as a contract. Migrations are code: review them, test them against a copy of production-shaped data, and never edit one that has already shipped. The fastest way to lose a weekend is a hand-applied production schema change nobody recorded.",
          "Connection management deserves respect in serverless environments. A Next.js frontend on Vercel plus a Hono API on a long-running Node process is a comfortable pairing precisely because the API side can hold a proper connection pool. If you deploy the API to an edge or serverless runtime instead, put a pooler such as PgBouncer or your database provider's pooled endpoint in front of Postgres, or a traffic spike will exhaust connections before it exhausts anything else.",
          "Cache deliberately. Read-heavy, slow-changing data — model catalogues, public content, configuration — belongs in a cache with a TTL you chose on purpose. User-specific data needs invalidation you can reason about. And whatever you cache, log hit rates; an unmonitored cache is just a second database with worse tooling.",
        ],
        list: [
          "Validate every input with a schema at the route boundary; reject early with structured errors.",
          "Scope every user-owned query by user id inside the query, not after fetching.",
          "Run migrations in CI and never edit a shipped migration.",
          "Pool database connections, especially from serverless runtimes.",
          "Log request id, user id, route, latency and status for every API call.",
        ],
      },
      {
        heading: "Streaming AI responses through the stack",
        paragraphs: [
          "If your product streams LLM output, the architecture must not buffer it anywhere. Hono can return a streaming response directly; Next.js can consume it in a client component with fetch and a reader, or proxy it — but every hop you add is a place where buffering, timeouts or compression can silently turn a stream into a slow single response. Keep the path short: browser to API, tokens flowing as they are generated.",
          "Design the stream protocol as carefully as a REST API. Send typed events — token, tool-call, citation, error, done — rather than raw text the frontend must guess at. When a tool call happens mid-answer, the UI should show it; when generation fails halfway, the UI should know whether to offer a retry. A small event vocabulary now prevents a rewrite later.",
          "Cancellation is part of the protocol too. When the user navigates away or hits stop, propagate that abort signal to the model provider so you stop paying for tokens nobody will read. Aborted requests that keep generating in the background are a quiet, steady leak in every AI product's budget.",
        ],
      },
      {
        heading: "Deployment shape and scaling past the demo",
        paragraphs: [
          "Deploy the two halves independently: Next.js on Vercel for its rendering and edge network, the Hono API wherever its workload fits — a container on a small VPS or a platform like Fly.io or Railway for long-running processes and connection pooling, or Workers if the API is stateless and latency-sensitive. Independent deploys mean a frontend copy change never restarts your API, and an API migration never blocks a marketing page.",
          "Scaling past the demo is mostly about removing shared bottlenecks in order: stateless API instances behind a load balancer, a pooled database, Redis for rate limiting and queues, and background workers for anything slower than a request should wait for — embeddings, report generation, email. None of this requires a rewrite if the boundaries were clean from the start, which is the whole point of choosing this shape early.",
          "The architecture is not exciting, and that is its virtue. Next.js does what it is best at, Hono does what it is best at, types flow between them without code generation, and each half can grow at its own pace. Demos are easy; systems that stay easy at user ten thousand are the ones worth building.",
        ],
      },
    ],
    takeaways: [
      "Split rendering (Next.js) from business logic (Hono) so each deploys and scales independently.",
      "Hono RPC plus Zod gives end-to-end types and boundary validation with no code generation.",
      "Authenticate in middleware, authorise inside queries scoped by user id.",
      "Keep streaming paths short, use typed stream events, and propagate cancellation to providers.",
      "Pool database connections and move slow work to background queues before traffic forces you to.",
    ],
  },
  {
    slug: "swin-transformer-image-classification",
    title: "Swin Transformers for Image Classification: A Practical Field Guide",
    description:
      "Swin Transformer image classification in practice: shifted windows, transfer learning, augmentation, training stability and deployment trade-offs.",
    tags: ["Computer Vision", "Transformers", "Deep Learning"],
    date: "2026-11-18",
    intro:
      "When I needed a backbone for brain MRI classification, the choice came down to a proven CNN or a Swin Transformer I had only read about. Swin won on accuracy for our data — but only after I understood its window mechanics well enough to configure, train and debug it properly.",
    sections: [
      {
        heading: "Why Swin works where plain ViT struggles",
        paragraphs: [
          "The original Vision Transformer treats an image as a flat sequence of patches and runs global self-attention over all of them. That is elegant and expensive: attention cost grows quadratically with the number of patches, so high-resolution images become impractical, and the model has almost no built-in sense of locality, which makes it data-hungry. On modest medical datasets, a plain ViT often underperforms a good CNN.",
          "Swin fixes both problems with two ideas borrowed from CNN design. First, attention is computed inside local windows — typically 7 by 7 patches — so cost scales linearly with image size. Second, the architecture is hierarchical: patch merging layers progressively downsample the feature maps while widening channels, producing the multi-scale feature pyramid that downstream tasks and transfer learning expect. Local attention plus hierarchy is why Swin behaves like a CNN in efficiency and like a transformer in capacity.",
        ],
      },
      {
        heading: "Shifted windows, explained without the maths headache",
        paragraphs: [
          "Local windows alone would trap information inside each 7 by 7 block; a lesion crossing a window boundary would never be seen whole. Swin's answer is to alternate layers: one layer uses regular window partitioning, the next shifts the window grid by half a window size, so patches that were separated now share a window and exchange information. Over successive layers, context propagates across the whole image while every attention operation stays local and cheap.",
          "The implementation trick worth knowing is the cyclic shift with attention masking: instead of padding, the feature map is rolled so shifted windows wrap around, and a mask prevents attention between regions that were not actually adjacent. You do not need to implement this yourself — timm and torchvision both ship correct Swin implementations — but understanding it explains the occasional shape error when your input resolution is not divisible by the window size and patch merging factors.",
          "That divisibility point bites in practice. A 224 by 224 input with 4 by 4 patches gives a 56 by 56 grid, which merges cleanly down through 28, 14 and 7. Feed an odd resolution like 240 and some configurations pad or error depending on the library version. Standardise your input size early, and make the preprocessing pipeline enforce it for every image, training and inference alike.",
        ],
      },
      {
        heading: "Transfer learning: the only sane starting point",
        paragraphs: [
          "Training Swin from scratch on a few thousand medical images is a way to produce an expensive random number generator. Start from ImageNet-pretrained weights — Swin-Tiny or Swin-Small are the practical sizes for most classification work — and fine-tune. The pretrained features already encode edges, textures and shapes; your job is to adapt the decision layers and gently adjust the backbone to your domain.",
          "Use a lower learning rate for the backbone than for the new classification head, and consider freezing the earliest stages for the first epochs while the head catches up. A common failure is a randomly initialised head sending huge gradients into a good backbone in epoch one and destroying the features you paid for. Differential learning rates and a short warmup prevent that self-inflicted wound.",
          "Match the input distribution to pretraining as closely as your domain allows. MRI scans are single-channel; replicating the channel three times to match RGB pretraining works well in practice. Keep normalisation statistics consistent between training and inference — a mismatch here quietly costs more accuracy than most architecture choices gain.",
        ],
        code: {
          lang: "python",
          title: "Fine-tuning Swin with timm",
          snippet: `import timm
import torch
from torch import nn

# Pretrained backbone, new head for our classes
model = timm.create_model(
    "swin_small_patch4_window7_224",
    pretrained=True,
    num_classes=4,          # e.g. four tumour categories
    drop_rate=0.1,
    drop_path_rate=0.1,     # stochastic depth, helps small datasets
)

# Differential learning rates: gentle on the backbone, faster on the head
head_params = list(model.head.parameters())
head_ids = {id(p) for p in head_params}
backbone_params = [p for p in model.parameters() if id(p) not in head_ids]

optimizer = torch.optim.AdamW(
    [
        {"params": backbone_params, "lr": 1e-5},
        {"params": head_params, "lr": 1e-4},
    ],
    weight_decay=0.05,
)

scheduler = torch.optim.lr_scheduler.OneCycleLR(
    optimizer,
    max_lr=[1e-5, 1e-4],
    total_steps=NUM_EPOCHS * STEPS_PER_EPOCH,
    pct_start=0.1,  # warmup protects pretrained features
)

criterion = nn.CrossEntropyLoss(label_smoothing=0.1)`,
        },
      },
      {
        heading: "Augmentation and regularisation for small datasets",
        paragraphs: [
          "Medical imaging datasets are small, imbalanced and precious. Augmentation is how you stretch them without lying to the model: flips and small rotations where anatomy permits, modest brightness and contrast jitter, and techniques like RandAugment or TrivialAugment that apply a random policy per image. What you must not do is augment in ways that change the diagnosis — aggressive cropping that removes the lesion teaches the model that lesion-free images carry the lesion label.",
          "Mixup and CutMix deserve a place in the toolbox for classification. Blending images and labels, or pasting a patch from one scan into another with proportional labels, regularises decision boundaries and improves calibration. They feel wrong the first time you see them and work anyway; validate on your own split rather than trusting either instinct.",
          "Class imbalance needs explicit handling. If one tumour type has ten times the scans of another, plain cross-entropy will happily sacrifice the minority class. Use class-weighted loss or a balanced sampler, and judge the model on per-class recall and a confusion matrix, never headline accuracy alone. In a medical context, the class you miss matters more than the average you report.",
        ],
        list: [
          "Split data by patient, never by image — slices from one scan in both sets leak the answer.",
          "Augment within anatomical plausibility; never crop the pathology out of a positive image.",
          "Try Mixup or CutMix and label smoothing; measure calibration, not just accuracy.",
          "Handle imbalance with class weights or balanced sampling, and report per-class recall.",
          "Keep a held-out test set untouched until the final evaluation.",
        ],
      },
      {
        heading: "Training stability and debugging",
        paragraphs: [
          "Transformers are less forgiving optimisees than CNNs. AdamW with weight decay, learning-rate warmup, gradient clipping and a cosine or one-cycle schedule are the standard recipe for a reason. If loss spikes or NaNs appear, check in order: learning rate too high for the backbone, mixed-precision overflow, corrupted images or labels in a batch, and augmentation producing empty or constant inputs. Most instability is one of those four.",
          "Watch the gap between training and validation curves like a hawk. Swin's capacity will memorise a small dataset given the chance; early stopping on validation loss, stochastic depth and weight decay are your brakes. When validation plateaus while training accuracy climbs, more epochs are not the answer — more data, stronger augmentation or a smaller model is.",
          "Log everything per run: configuration, seed, data split version, per-class metrics. When a result improves, you need to know which change caused it; when it regresses, you need to reproduce the last good run. Experiment tracking feels like overhead until the first time it saves a week.",
        ],
      },
      {
        heading: "Deployment trade-offs",
        paragraphs: [
          "Swin-Small at 224 resolution is comfortable on a modest GPU and workable on CPU for low request volumes, but measure latency on your actual serving hardware with your actual batch size — single-image inference is dominated by overhead that benchmark tables ignore. Export to ONNX or TorchScript if your serving stack prefers it, and verify the exported model produces identical outputs on a validation batch before it touches traffic.",
          "Choose the smallest variant that meets your accuracy bar. Swin-Tiny is often within a point of Small on transfer tasks at a fraction of the cost, and that difference compounds across every inference for the life of the product. Accuracy you cannot afford to serve is not accuracy your users receive.",
          "Finally, pair the classifier with explanation and calibration before calling it done, especially anywhere near medicine. A Swin model that shows its Grad-CAM heatmap and reports honest confidence is a tool; one that emits bare labels is a liability. The architecture gets you the accuracy — the engineering around it earns the trust.",
        ],
      },
    ],
    takeaways: [
      "Local window attention plus hierarchy gives Swin CNN-like efficiency with transformer capacity.",
      "Standardise input resolution so patch merging and windows divide cleanly.",
      "Always fine-tune from pretrained weights, with a gentler learning rate on the backbone.",
      "Split by patient, augment plausibly, and judge per-class recall — not headline accuracy.",
      "Pick the smallest Swin variant that clears your bar, and verify latency on serving hardware.",
    ],
  },
];
