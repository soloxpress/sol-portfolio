# Portfolio Chatbot Architecture (Phase 2)

## Overview

The portfolio chatbot allows visitors to ask questions about Sol's background, case studies, AI practice, and contact information. It is designed with guardrails to prevent hallucinations and maintain strict scope boundaries.

**Status:** Phase 1 (v1) includes scaffolding only. Full implementation planned for Phase 2.

---

## Design Principles

### 1. No Hallucinations
- **Only answer from structured knowledge base** (`/src/knowledge/`)
- If data doesn't exist, respond with "I don't have that information"
- Never invent details, dates, or outcomes

### 2. Strict Scope
- **Allowed:** Professional background, case studies, AI practice, contact info
- **Forbidden:** Personal life, politics, advice, unrelated work
- Clear fallback responses for out-of-scope queries

### 3. Transparency
- Users know they're interacting with a chatbot
- Cite sources when possible (e.g., "From Case Study 1...")
- No tracking or data retention beyond session

### 4. Accessibility
- Keyboard-navigable chat interface
- Screen-reader friendly (ARIA labels, focus management)
- Clear visual indicators (typing state, errors)

---

## Architecture

### Knowledge Base (`/src/knowledge/`)

All chatbot responses derive from structured, version-controlled TypeScript files:

- **`profile.ts`**: Sol's background, experience, capabilities, contact
- **`ai-practice.ts`**: AI framework, evaluation methods, governance
- **`case-studies/`**: Per-case-study facts (problems, approach, outcomes)
- **`guardrails.ts`**: Allowed/forbidden topics, fallback responses, system prompt

**Why structured data?**
- No hallucinations (only source content)
- Easy to update (edit TS files, not prompts)
- Testable retrieval (unit test queries against known data)

### Retrieval Logic (`/src/lib/chatbot/retrieval.ts` - Phase 2)

**Options:**
1. **Keyword matching:** Simple, fast, but limited
2. **Semantic search:** Use embeddings (OpenAI, local model) for better relevance
3. **Hybrid:** Keyword + semantic for best results

**Recommended approach:**
- Embed all FAQs and knowledge snippets upfront
- On query, embed user question → find top 3-5 relevant snippets
- Pass snippets as context to LLM

### LLM Integration (Phase 2)

**Options:**
- **OpenAI GPT-4/3.5:** High quality, requires API key, costs per token
- **Anthropic Claude:** Strong reasoning, similar cost structure
- **Local model (e.g., Llama):** Privacy-friendly, requires hosting

**Recommended:** Start with OpenAI GPT-3.5-turbo (cost-effective, good quality)

**System Prompt:**
```
You are a helpful assistant for Solomon Osadolo's portfolio website.

STRICT RULES:
1. ONLY answer using the provided knowledge base
2. If information is missing, say "I don't have that information"
3. NEVER make up details
4. NEVER discuss topics outside Sol's professional work

[Allowed topics, fallback responses, etc. from guardrails.ts]
```

### Guardrails (`/src/knowledge/guardrails.ts`)

**Pre-LLM checks:**
- Detect out-of-scope queries (e.g., "What's Sol's favorite food?")
- Return fallback response without calling LLM

**Post-LLM checks:**
- Scan response for hallucination indicators (dates not in knowledge base, etc.)
- Flag and reject suspicious responses

**Rate limiting:**
- 10 requests per minute per IP (prevent abuse)
- Return 429 status if exceeded

### API Endpoint (`/src/pages/api/chat.ts`)

**Request:**
```json
{
  "message": "What is Sol's experience with AI evaluation?",
  "conversationId": "optional-uuid"
}
```

**Response:**
```json
{
  "message": "Sol has led AI evaluation frameworks...",
  "conversationId": "uuid",
  "sources": ["Case Study 1", "AI Practice"]
}
```

**Error handling:**
- 400: Invalid request
- 429: Rate limit exceeded
- 500: Internal error (log for debugging)

---

## UI Components

### `ChatButton.astro` (v1: placeholder)
- Fixed position (bottom-right corner)
- "Ask me anything" with chat icon
- Disabled state with "Coming soon" tooltip
- Phase 2: Enable and trigger ChatInterface

### `ChatInterface.astro` (Phase 2)
- Modal or slide-in panel
- Message list (scrollable)
- Input field (multiline, Enter to send)
- Typing indicator while waiting
- Error states (rate limit, out of scope)
- Close button (accessible)

### `ChatMessage.astro` (Phase 2)
- User vs. assistant styling
- Markdown support (for links, lists)
- Timestamp (optional)
- Copy message button (optional)

---

## Testing Strategy

### Unit Tests
- Test retrieval against known questions
- Verify guardrails catch out-of-scope queries
- Ensure fallback responses are returned

### Integration Tests
- End-to-end flow: query → retrieval → LLM → response
- Test rate limiting
- Test error handling

### Quality Evaluation
- Build test set of 50-100 questions
- Run through chatbot, evaluate accuracy, tone, safety
- Track hallucination rate, fallback rate, user satisfaction

---

## Phase 2 Implementation Plan

### Step 1: Retrieval (Week 1)
- Implement semantic search using OpenAI embeddings
- Test retrieval accuracy against test set

### Step 2: LLM Integration (Week 2)
- Integrate OpenAI GPT-3.5-turbo
- Implement guardrails (pre/post-LLM checks)
- Test on 20-30 queries

### Step 3: UI Implementation (Week 3)
- Build ChatInterface component
- Add keyboard navigation, ARIA labels
- Test accessibility

### Step 4: QA & Launch (Week 4)
- Run full test set (50-100 queries)
- Monitor hallucination rate, fallback rate
- Soft launch to small audience, gather feedback
- Iterate based on feedback

---

## Privacy & Security

### Privacy
- No user data stored (ephemeral sessions only)
- No tracking or analytics beyond aggregate usage
- No PII collected

### Security
- Rate limiting to prevent abuse
- Input sanitization (prevent prompt injection)
- LLM output filtering (detect malicious content)

---

## Monitoring & Iteration

### Metrics to Track
- **Usage:** Queries per day, unique visitors
- **Quality:** Hallucination rate, fallback rate, user satisfaction
- **Performance:** Response time, uptime

### Iteration Loop
- Review chatbot logs weekly
- Flag poor responses, add to test set
- Refine knowledge base and prompts
- Re-run test set to measure improvement

---

## Budget Estimate (Phase 2)

**OpenAI GPT-3.5-turbo:**
- ~$0.002 per query (assuming 500 tokens)
- 1000 queries/month = ~$2/month
- 10,000 queries/month = ~$20/month

**Embedding costs:**
- One-time: ~$0.10 to embed all knowledge
- Negligible ongoing cost

**Total estimated cost:** $5-25/month depending on traffic

---

## Open Questions (for Phase 2)

1. Should conversation history be preserved across sessions? (Currently: no)
2. Should chatbot proactively suggest questions? (e.g., "Ask me about...")
3. Should responses include links to relevant pages? (Yes, likely helpful)
4. What's the desired tone? (Professional, friendly, concise)

---

## Staff-Level Signal

This chatbot architecture demonstrates:
- **Systems thinking:** Structured knowledge base, retrieval strategy, guardrails
- **Responsible AI:** No hallucinations, strict scope, transparency
- **Evaluation-ready:** Test sets, metrics, iteration loops
- **Governance:** Privacy by default, rate limiting, monitoring

This is not "AI for hype"—it's AI applied thoughtfully, with clear boundaries and measurable quality.
