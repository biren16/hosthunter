# HostHunter product brief

<!-- impeccable:product-schema 1 -->

## Platform

web

## Product purpose

HostHunter is a passive, evidence-first domain intelligence and reconnaissance platform. A user enters a domain and receives a readable investigation of publicly observable signals without intrusive probing, unsupported conclusions, or the posture of a vulnerability scanner.

**Positioning.** A professional cyber tool made approachable.

The product must be credible to security-minded users while remaining clear to someone who only wants to know what a domain exposes, how its infrastructure connects, and what the observations mean.

## Core promise

> Evidence first. Explanation second. Verdicts only when justified.

HostHunter moves from a domain name to an oriented understanding of its public footprint across two depths.

1. **Orientation.** Plain-language analysis that tells the user what was observed, why it matters, and what remains unknown.
2. **Evidence.** Complete module output, provenance, timestamps, raw values, and failure or partial-success details for verification.

The overview is the orientation layer. It is not a second raw-data dump and must not manufacture a score, severity, confidence, or verdict.

## Initial capability surface

The scan is organized into nine modules:

- DNS
- WHOIS
- SSL/TLS
- IP Intelligence
- Website
- Technology
- CDN
- Email Security
- Subdomains, using passive certificate-transparency observations

Each module may succeed, fail, or return partial evidence independently. A partial scan remains useful and stays visible as partial rather than being flattened into success or failure.

## Trust rules

- HostHunter is passive by default. Do not imply intrusive testing.
- An observation is not automatically a risk finding.
- Unknown does not mean insecure. Missing data can reflect unavailable coverage, privacy controls, DNS behavior, rate limits, or a failed module.
- DKIM non-detection through common selectors is not proof that DKIM is absent.
- Certificate-transparency hostname observations are not proof of current DNS resolution, reachability, or ownership.
- Never invent severity, confidence, risk scores, or verdicts without a defined, supported basis.
- Keep evidence distinct from interpretation, and label interpretation as such.
- Preserve uncertainty, provenance, timing, and module errors.

## Experience direction

HostHunter must be fast, quiet, precise, and controlled. Cinematic means pacing, composition, typography, continuity, and restrained motion, not effects, artificial waiting, or a theatrical loading screen.

The landing page must stay concise and direct: explain the product in plain language, make domain entry clear, show useful examples, and keep deep philosophy, API detail, and roadmap material in separate documentation.

The results experience makes the next question clear: what was observed, what it means, what to inspect next, and where the supporting evidence appears.

## Operating context

Each scan runs one investigation across DNS, WHOIS, SSL/TLS, IP intelligence, Website, Technology, CDN, Email Security, and Subdomains. Users start with orientation and then inspect each module's supporting evidence and raw response details.

## Users

- Domain owners and operators who need a clear public-footprint explanation.
- Developers and product teams checking domains, hosting, certificates, technologies, and email posture.
- Security practitioners who need complete evidence and raw detail without a noisy dashboard.

Plain language is the default. Technical terms appear when useful, paired with a human-readable label or explanation.

## Brand commitments

- Preserve the HostHunter name and evidence-first voice.
- Keep the tone calm, precise, credible, and approachable.
- Follow the editorial visual identity: warm ivory and black palette, serif-led typography, restrained motion, and rule-based composition.

## Evidence on hand

- The repository contains the nine-module `/scan` response contract, deterministic cross-module analysis in `backend/analysis/engine.py`, evidence normalization and conservative snapshot comparison in `backend/analysis/normalize.py` and `backend/analysis/compare.py`, and the React frontend implementation.
- `eval/` contains repeatable evaluation benchmarks across 200 Tranco domains comparing baseline and concurrent scan runs, partial-DNS behavior, and comparison against `theHarvester`.
- No customer testimonials or external endorsements are available. Do not fabricate them.

## Product principles

1. Evidence first. Explanation second. Verdicts only when justified.
2. Unknown is not insecure. Preserve uncertainty and provenance.
3. Make expert evidence understandable without flattening it into a score.
4. Keep investigation behavior truthful with no fake progress, artificial waiting, or unsupported claims.
5. Preserve the raw record so users can verify the explanation.

## Accessibility and inclusion

Keyboard access, readable contrast, reduced-motion behavior, narrow-screen layouts, and clear recovery states are required. The interface must remain clear to users without networking or cybersecurity expertise.

## Non-goals for the current product

- Active exploitation, vulnerability scanning, or stealth claims.
- A universal security grade for every domain.
- Replacing expert judgment with a single composite score.
- Making the interface appear impressive by hiding uncertainty or slowing the user down.

## Future differentiation

`backend/analysis/engine.py` already emits deterministic cross-module observations, and `backend/analysis/normalize.py` and `backend/analysis/compare.py` already normalize scan evidence and compute conservative same-domain diffs. Remaining product growth includes scan persistence and history, a snapshot comparison UI, proxy/VPN detection, and exportable evidence-cited reports. Reports remain later-stage output rather than a burden on the first scan.
