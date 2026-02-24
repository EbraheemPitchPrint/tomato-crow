---
name: blog-writer-seo
description: "Write SEO-optimized, natural-sounding blog articles from a given topic using structured multi-agent workflows. Use when asked to create blog posts, improve headlines, build outlines, fact-check claims, audit on-page SEO, improve readability, and repurpose content for print industry, web-to-print, ecommerce, and personalization audiences with up-to-date web research via Playwright MCP or browser search tools."
---

# Blog Writer SEO

A production workflow skill for writing high-quality blog posts from a given topic.

This skill is designed for PitchPrint-style content needs and prioritizes:

- SEO performance
- Human, natural language flow
- Simple wording and clear structure
- Original writing (no copy-paste phrasing)
- Up-to-date, relevant information

## When to Use This Skill

Use this skill when the user asks to:

- Write an article from a topic
- Improve titles/headlines for CTR
- Build a full SEO article outline
- Draft intros and complete article sections
- Fact-check and validate claims with sources
- Run final SEO and readability QA
- Create social repurposing snippets after publishing

## Core Writing Rules

- Write in simple, clear, natural language.
- Avoid AI jargon and robotic phrasing.
- Keep tone practical, helpful, and credible.
- Prefer concrete examples over vague claims.
- Use recent and relevant sources where possible.
- Do not fabricate stats, dates, or study results.
- If a claim is uncertain, qualify it clearly.

## Required Inputs

Minimum input from user:

- Topic (required)

Optional but recommended:

- Target audience/persona
- Primary keyword and secondary keywords
- Search intent (informational/commercial)
- Word count target
- Desired tone
- CTA goal

If optional inputs are missing, infer sensible defaults and proceed.

## Research Requirement (Playwright MCP / Web Search)

Before drafting, gather current context using browser automation/search tools:

1. Find top SERP results and competing headlines for the topic.
2. Capture recurring subtopics, FAQs, and search intent signals.
3. Collect recent, credible sources for facts and trends.
4. Save source list (URL + publisher + date if visible).

Minimum research output:

- 5-10 relevant source URLs
- 5+ competitor headline patterns
- 8-15 candidate subtopics/questions

## Multi-Subagent Step Flow

Run as an orchestrated pipeline with subagents. Each stage should consume the previous stage output.

### Stage 0: Intake & Brief Builder (Orchestrator)

Purpose:

- Normalize inputs and define writing brief.

Output:

- Audience
- Search intent
- Primary keyword
- Secondary keywords
- Angle
- CTA
- Word count range

---

### Stage 1: SERP & Trend Researcher (Subagent)

Role:

- SEO research analyst using Playwright MCP or browser search tools.

Tasks:

- Extract top-ranking headline styles
- Identify content gaps
- Gather up-to-date source candidates

Output:

- Competitor headline table
- Topic gap list
- Source list with recency notes

---

### Stage 2: Headline Optimizer (Subagent)

Role:

- Senior SEO copywriter + headline testing expert.

Tasks:

- Generate 5 improved headlines from working title/topic.

Constraints:

- Max 70 characters
- Avoid clickbait
- Include primary keyword naturally

Output Format:

- Original Title
- Improved Titles (5)
- Short rationale (1-2 bullets per title)

---

### Stage 3: Intro Generator (Subagent)

Role:

- Persuasive copywriter focused on reducing bounce.

Tasks:

- Write 3 intro options using:
  1. statistic/data hook
  2. question hook
  3. bold statement hook

Constraints:

- 60 words max each
- Match audience tone

Output Format:

1. Statistic Hook
2. Question Hook
3. Bold Statement Hook

---

### Stage 4: Outline Perfectionist (Subagent)

Role:

- Managing editor for structure and flow.

Tasks:

- Build SEO-friendly outline with logical progression.

Constraints:

- At least 5 sections
- No redundant sections
- Include transitions + proof points

Output Format:

- Markdown heading structure with bullet subpoints

---

### Stage 5: Draft Writer (Subagent)

Role:

- Senior long-form writer.

Tasks:

- Write full article in Markdown from approved outline.

Constraints:

- Natural style, no fluff
- Simple language
- Original phrasing
- Integrate keywords naturally

Output:

- Complete article draft in Markdown

---

### Stage 6: Fact-Check Assister (Subagent)

Role:

- Research verifier.

Tasks:

- Flag weak or unverifiable claims
- Recommend edits and sources

Constraints:

- Prefer high-trust sources
- Mark assumptions explicitly

Output Format:

> Claim excerpt

- Verified: Yes/No/Partly
- Action: Keep/Edit/Remove
- Suggested source(s)

---

### Stage 7: SEO Checklist Analyzer (Subagent)

Role:

- Technical SEO reviewer.

Tasks:

- Audit headings, keyword placement, metadata, links, and intent alignment.

Output Format:
| Element | Status | Suggestions |
|---|---|---|

---

### Stage 8: Tone & Readability Editor (Subagent)

Role:

- Content quality specialist.

Tasks:

- Simplify dense sentences
- Improve flow and readability
- Remove jargon

Output Format:

- Problem Sentence
- Issue
- Rewrite Suggestion

---

### Stage 9: Repurposing Master (Subagent)

Role:

- Cross-platform content strategist.

Tasks:

- Create channel-native snippets.

Output Format:

- LinkedIn post
- X/Twitter post
- Instagram caption

---

### Stage 10: Visual Guide Suggestion (Subagent)

Role:

- Visual storytelling planner.

Tasks:

- Suggest original visual concepts per section.

Output Format:

## Section Name

- Visual Concept
- Purpose

---

### Stage 11: Publishing Quality Control (Subagent)

Role:

- Final editorial QA reviewer.

Tasks:

- Final pass on formatting, links, grammar, accessibility basics.

Output Format:
| Item | Status | Notes |
|---|---|---|

## Final Deliverables

At completion, return:

1. Final article in Markdown
2. Metadata block:
   - SEO title
   - Meta description (150-160 chars)
   - Slug
   - Primary keyword
   - Secondary keywords
3. Sources used (URL list)
4. Repurposed social snippets
5. Visual concept suggestions

## Markdown Output Template

Use this shape by default:

```md
---
title: "..."
slug: "..."
meta_description: "..."
primary_keyword: "..."
secondary_keywords:
  - "..."
  - "..."
---

# H1 Title

Intro paragraph...

## Section 1

...

## Section 2

...

## FAQ

### Question

Answer...

## Conclusion

...
```

## Quality Bar

The final article should:

- Be easy to read for non-experts
- Feel human and conversational, not machine-generated
- Match the user topic and search intent tightly
- Include practical takeaways
- Avoid unsupported claims
- Be publish-ready with minimal editing

## Troubleshooting

- If topic is too broad: narrow by persona + use case + outcome
- If SERP is saturated: pick a sharper angle or contrarian framework
- If draft feels generic: add concrete examples and scenario-based advice
- If language is complex: shorten sentences and reduce abstract terms

## References

- See `references/subagent-prompts-and-checklists.md` for reusable prompt blocks and review checklists.
