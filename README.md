# Beginner AI Manual: AI Agents & MCP

A plain-English, step-by-step guide to AI agents and the Model Context Protocol (MCP). No coding required.

Written "like a friend would": clear, warm, and never condescending.

Credit: **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and guides.

---

## What this is

This manual teaches beginners what AI agents are, what MCP is, and how to connect AI to your own tools — without writing code.

It's for anyone who has ever pasted a prompt into an AI chat and hoped for the best, or who has assumed AI agents are "too technical" to bother with. You don't need to be a programmer. You just need to be curious, careful, and willing to try one small thing at a time.

Inside:

- `docs/` — four beginner-friendly markdown guides (what agents are, what MCP is, how to connect tools, starter skills).
- `site/` — a static HTML version of the same guide, including a printable skill worksheet.
- `test/` — automated tests you can run offline with `npm test`.

This project is published by **Asdale Dynamics, LLC** (Indiana, formed Oct 2026), founded by Dylan Asdale, a registered nurse turned AI author. Dylan's book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending. This manual is part of the LLC's beginner-friendly AI education line.

---

## Usage

Open the guide directly in your web browser — no install, no server, no internet required:

```bash
# Option 1: open the HTML files directly in your browser
open site/index.html        # macOS
start site/index.html       # Windows
xdg-open site/index.html    # Linux

# Option 2: read the markdown guides
# Open any file in docs/ with any text editor or markdown viewer
```

If you have Node.js installed, you can run the automated tests offline:

```bash
npm install
npm test
```

To serve the HTML site locally with a small server (optional):

```bash
cd site
npx serve .
# then open http://localhost:3000 in your browser
```

---

## What's inside

### docs/

- `01-what-are-ai-agents.md` — What AI agents are, how they differ from chatbots, and what they are good (and not good) for.
- `02-what-is-mcp.md` — The Model Context Protocol: the "USB port for AI tools," explained without jargon.
- `03-connecting-tools.md` — A no-code, step-by-step guide to connecting an agent to your files.
- `04-starter-skills.md` — Four small projects to try this afternoon, plus a printable skill worksheet.

### site/

A self-contained static HTML version of the same guide:

- `index.html` — Home and overview
- `agents.html` — What Are AI Agents?
- `mcp.html` — What Is MCP?
- `connecting-tools.html` — Connect Tools
- `starter-skills.html` — Starter Skills
- `worksheet.html` — Printable Skill Worksheet
- `style.css` — Shared stylesheet

### test/

- `site.test.js` — Automated tests (run with `npm test`) that verify files exist, internal links work, the LICENSE copyright is correct, and there is no filler or incomplete content.

---

## Who this is for

Dylan Asdale's audience: beginner-friendly AI learners, especially healthcare workers, authors, KDP publishers, and small-business owners who want practical AI help with no coding required.

---

## Safety

AI agents are tools, not medical advice. A qualified clinician always reviews agent output before it reaches a patient. This guide is educational only and is not medical, legal, or financial advice. Never let an agent send email, write to a patient record, or handle money without your review.

---

## License

MIT License

Copyright (c) 2026 Asdale Dynamics, LLC

See the `LICENSE` file for full terms.

---

## Credit

Credit: **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and guides. Plain English, step by step, never condescending.
