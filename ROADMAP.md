# HostHunter roadmap

Priorities describe product outcomes. Reorder them when evidence or user feedback changes the sequence.

## P0. Establish truthful scan performance

- Implemented in backend: `backend/main.py` runs all nine collectors in parallel via `ThreadPoolExecutor` under a 20-second deadline with bounded concurrency slots, `backend/utils/scan_context.py` deduplicates domain resolution and website HTTP fetches per scan, and `eval/` holds repeatable 200-domain benchmark scripts and records comparing baseline against concurrent execution.
- Remaining: record and compare frontend timing baselines from submit to visible result in `frontend/` and remove any measured client bottleneck without breaking the API contract.
- Keep data lifecycle and visual lifecycle independent.

## P1. Make the current scan understandable

- Keep the landing page focused around domain entry and passive-scan expectations.
- Maintain the two-depth results model: plain-language overview first, complete evidence underneath.
- Preserve honest labels for partial, unavailable, not checked, and unknown states.
- Keep error recovery clear with cause, scan status, remaining data, and retry.
- Explain technical terms in context and maintain supporting-text readability.

## P1. Establish the module system

- Apply shared status, summary, evidence, provenance, and limitation conventions across all nine modules: DNS, WHOIS, SSL/TLS, IP Intelligence, Website, Technology, CDN, Email Security, and Subdomains.
- Keep module layouts suited to each data shape instead of forcing identical card structures.
- Keep raw JSON available through progressive disclosure without making it the default view.

## P2. Refine identity and interaction

- Maintain the restrained HostHunter visual system built around signal, connection, and explanation.
- Keep transitions non-blocking and aware of `prefers-reduced-motion`.
- Verify typography, contrast, spacing, iconography, and dark-mode behavior across real viewport sizes.

## P2. Persistence and analysis

- Implemented in backend: `backend/analysis/engine.py` derives deterministic, evidence-referenced observations (`certificate-name-footprint`, `web-tls-delivery`, `mail-configuration`, `delivery-infrastructure`) without inventing scores or verdicts, and `backend/analysis/normalize.py` and `backend/analysis/compare.py` produce canonical `infrastructure` payloads, versioned snapshots, and conservative same-domain diffs.
- Remaining: add persisted scan history with timestamps and domain identity, build the snapshot comparison UI in `frontend/`, adopt RDAP alongside WHOIS, expand CDN range coverage, and explore proxy/VPN detection with documented limitations.

## P3. Durable outputs

- Design exportable reports around evidence, provenance citations, limitations, and generation time.
- Support sharing and export after scan history and snapshot comparison are available in the UI.

## Guardrails

- Do not market unbuilt roadmap items as current capability.
- Every milestone must preserve partial success and uncertainty.
- Prefer measurable comprehension and timing improvements over visual novelty.
