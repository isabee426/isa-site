// All site copy lives here. Pulled from experience-bank.md — edit this file, not the components.

// Empty strings are hidden on the site, so nothing renders broken.
export const links = {
  email: "isabshapland@gmail.com",
  linkedin: "https://www.linkedin.com/in/isabella-shapland/",
  github: "https://github.com/isabee426",
  resume: "/Resume-Isabella-Shapland.pdf",
  trainloopPaper: "/arc-agi-execution-bottleneck.pdf",
  intelArticle:
    "https://medium.com/@oarevalo/improve-battery-life-and-performance-using-the-intel-battery-life-diagnostics-tool-86689f0f6a9f",
  ftGrpoPreprint: "https://arxiv.org/abs/2612.06666",
};

export const profile = {
  name: "Isabella Beltran Shapland",
  short: "Isa",
  role: "Machine Learning Researcher",
  affiliation: "UC Santa Cruz",
  focus: ["RL alignment", "visual reasoning", "model reliability"],
  seeking: "Open to research roles in post-training and AI safety",
};

export const about = [
  "I study how to make imperfect signals from inside a model safe to use in RL. My current work puts visual-attention probes into GRPO rewards for vision-language models, with constraints that let the probe break ties but never override correctness.",
  "I did my B.S. in Computer Science at UC Santa Cruz (2022–2026), where I pitched and first-authored a GRPO research paper in Dr. Yuyin Zhou's lab. Before that I worked on explainable ARC-AGI reasoning at TrainLoop (YC W25) and on on-device LLM tooling at Intel. Lately I've been spending my own time on safety, reward hacking, and mechanistic interpretability.",
];

export const interests = [
  {
    title: "Model internals as a training signal",
    text: "Using probes on attention and activations to shape RL rewards, with guarantees that an imperfect signal can't override what's actually correct.",
  },
  {
    title: "Faithfulness and model behavior",
    text: "Whether a model's stated reasoning reflects what really drove its answer, and how personas, pressure, and framing shift behaviors like reward hacking.",
  },
  {
    title: "Grounding in multimodal reasoning",
    text: "Why vision-language models drift off the image into repetition collapse, and why their execution fails even when their reasoning is right.",
  },
];

export const news = [
  { date: "Nov 2026", text: "My first-author FT-GRPO paper was accepted to Findings of EACL 2027." },
  { date: "Oct 2026", text: "Committed my first-author FT-GRPO paper to EACL 2027 after ACL Rolling Review." },
  { date: "Aug 2026", text: "Submitted my first-author paper on attention probes in GRPO rewards to ACL Rolling Review." },
  { date: "Mar 2026", text: "Graduated early with my B.S. in Computer Science from UC Santa Cruz." },
  { date: "Mar 2026", text: "Spoke on Baskin Engineering's undergraduate research panel at UCSC." },
  { date: "2025", text: "Wrote a research report at TrainLoop on explainable ARC-AGI v2 reasoning, showing GPT-5-nano's bottleneck is visual execution, not reasoning." },
  { date: "2025", text: "BrowseIQ won AgentHacks 2025." },
  { date: "May 2025", text: "Joined Intel as an ML Software Engineering Intern, building a Haystack RAG pipeline to pull CPU anomalies from system logs." },
  { date: "Sept 2023", text: "Joined ACM at UCSC as an ML researcher, testing BERT against Universal Trigger Token attacks." },
];

export type Person = { name: string; me?: boolean; href?: string };

export type Publication = {
  title: string;
  authors: Person[];
  venue: string;
  summary: string;
  highlights: string[];
  links: { label: string; href: string }[];
  figure?: "tiebreak" | "booklet";
};

export const publications: Publication[] = [
  {
    title: "Break the Loop with Good Attention: Visual-Attention-Based Probes in GRPO Rewards to Mitigate Repetition Collapse",
    authors: [
      { name: "Isabella Beltran Shapland", me: true },
      { name: "Hardy Chen", href: "https://g-h-chen.github.io/" },
      { name: "Cihang Xie", href: "https://cihangxie.github.io/" },
      { name: "Yuyin Zhou", href: "https://yuyinzhou.github.io/" },
    ],
    venue: "EACL 2027 (Findings)",
    summary:
      "Reasoning VLMs trained with GRPO can fall into repetition collapse when their attention drifts off the image. A frozen probe on visual attention (0.796 AUROC) is used only to break reward ties, never to override task correctness; we call this FT-GRPO. It also recovers a learning signal from fully tied groups, where vanilla GRPO gives no gradient at all.",
    highlights: ["+3.4 in-domain accuracy", "+6.3 on MathVision", "~⅓ less repetition", "Qwen3-VL-8B, full fine-tune"],
    links: links.ftGrpoPreprint ? [{ label: "arXiv", href: links.ftGrpoPreprint }] : [],
    figure: "tiebreak",
  },
  {
    title: "ARC-AGI v2: Explainable Reasoning Traces for GPT-5-Nano; The Execution Bottleneck",
    authors: [
      { name: "Isabella Beltran Shapland", me: true },
      { name: "Jackson Stokes", href: "https://www.linkedin.com/in/jacksonstokes" },
    ],
    venue: "TrainLoop research report, 2025",
    summary:
      "GPT-5-nano solves ARC-AGI v2 puzzles by writing illustrated instruction booklets made of IF-THEN steps. Its reasoning was fully correct on 45.5% of 33 human-annotated puzzles, compared with 0.9% raw benchmark accuracy. Execution then failed in 93.8% of those cases, so the bottleneck is visual execution, not reasoning.",
    highlights: ["45.5% correct reasoning", "93.8% execution failure", "failure-mode taxonomy"],
    links: [{ label: "pdf", href: links.trainloopPaper }],
    figure: "booklet",
  },
];

// Independent interpretability work. These are ongoing: describe the question and method, not results.
export const inProgress = [
  {
    title: "Narrative identity vs. trait prompting in reward hacking",
    text: "Does telling a model it's Hades from Disney's Hercules change how it cheats on ImpossibleBench differently from telling it \"you are evil\"? I build persona-vector-style directions for characters and traits, probe each layer for the exploit decision, compare steering at matched norms, and use a Jacobian lens to check whether the decision is legible before the model writes anything.",
    tags: ["reward hacking", "persona vectors", "probes", "J-lens"],
  },
];

export type Role = {
  org: string;
  role: string;
  place: string;
  dates: string;
  logo?: string;
  points: string[];
  link?: { label: string; href: string };
};

export const experience: Role[] = [
  {
    org: "UC Santa Cruz",
    role: "Machine Learning Student Researcher (EACL Findings) · Dr. Yuyin Zhou's lab",
    place: "Santa Cruz, CA",
    dates: "Jan 2026 – Nov 2026",
    logo: "/logos/ucsc.png",
    points: [
      "Pitched the project in office hours, then built all of it: the Verl training setup, RL configs, data ingestion, controls, and multi-arm ablations on 8×A100 and 2×H200 (the paper's 8B runs are all on 2×H200).",
      "Designed the tie-only injection method and showed that simply adding the probe to the reward lets confident wrong answers outrank right ones (the tie-break was right on 16 of 21 in-domain disagreements).",
    ],
  },
  {
    org: "TrainLoop (YC W25)",
    role: "ML Research Intern",
    place: "San Francisco, CA",
    dates: "Sept 2025 – Dec 2025",
    logo: "/logos/trainloop.png",
    points: [
      "Built a 6-stage pipeline that turns multimodal puzzle-solving into auditable reasoning booklets with a crop-transform-uncrop image loop.",
      "Designed the annotation schema and failure-mode taxonomy that made reasoning and execution measurable separately.",
    ],
    link: { label: "paper", href: links.trainloopPaper },
  },
  {
    org: "Intel",
    role: "ML Software Engineering Intern",
    place: "Santa Clara, CA",
    dates: "May 2025 – Sept 2025",
    logo: "/logos/intel.svg",
    points: [
      "Built a Haystack RAG pipeline (LLaMA-3.2) that pulls CPU anomalies from large JSON system logs, plus a deterministic Python validator to catch hallucinations.",
      "Wrote Intel's first internal documentation for hosting open-source models on integrated GPUs with Ollama and SYCL.",
    ],
    link: { label: "BLDT v3.0 write-up", href: links.intelArticle },
  },
  {
    org: "ACM at UCSC",
    role: "ML Researcher",
    place: "Santa Cruz, CA",
    dates: "Sept 2023 – June 2024",
    logo: "/logos/acm.svg",
    points: [
      "Tested BERT against gradient-based Universal Trigger Token attacks and developed a new robustness measure from the results.",
      "Ran the attack simulations in parallel across GPU nodes with Kubernetes and PyTorch.",
    ],
  },
];

export const projects = [
  {
    name: "Does a fork's deletion feel like my own?",
    tag: "Interpretability · Jacobian lens",
    text: "This exploratory research asks how many shared memories it takes for a model to have elevated fear-word mass regarding its fork’s deletion. Using Jacobian lens on Qwen3.5-4B, telling Qwen it was being deleted raised fear-word mass by +0.79 log units; a fork of itself, Wren, who shared all six tasks with Qwen, gave +0.22, and a Wren missing one memory in the middle gave none. The fear signal did not show up in the generated response.",
    href: "",
  },
  {
    name: "BrowseIQ",
    tag: "Winner, AgentHacks 2025",
    text: "An autonomous browser agent that analyzes browsing behavior with an LLM in real time and turns it into visual dashboards.",
    href: "https://devpost.com/software/browseiq",
  },
  {
    name: "Classified",
    tag: "UCSC Hack Day",
    text: "A red-team/blue-team privacy auditor. Tool-calling LLMs pivot through layered OSINT sources and map a person's exposed footprint on a live canvas.",
    href: "https://devpost.com/software/classified-a-privacy-auditor",
  },
];

export const talks = [
  {
    title: "Undergraduate research panel",
    host: "Baskin Engineering, UC Santa Cruz",
    date: "Mar 2026",
    text: "Talked about my work on hallucination mitigation for medical VQA and the years of research that led to it, and gave advice to students starting out in ML research.",
    image: "/talks/baskin-talk.jpg",
    imageAlt: "Isabella speaking into a microphone on a student research panel in front of a Baskin Engineering slide",
    href: "https://www.linkedin.com/posts/isabella-shapland_huge-thank-you-to-baskin-engineering-at-ucsc-activity-7437161607824089088-Dbsv",
  },
];

export const misc = [
  { text: "Outside of research, I sing a cappella." },
  {
    text: "Favorite non-ML build: with three classmates, I wrote a game-console emulator from scratch in C++, with CPU, GPU, and memory modules that run hex programs and render playable games.",
    link: { label: "code", href: "https://github.com/CSE111-Group-16/FinalProject-Group16" },
  },
];
