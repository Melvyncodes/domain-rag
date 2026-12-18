# Workshop Handbook

A domain RAG workbench for a fictional shared workshop. The browser demo uses local retrieval and exact source quotations. The optional local Ollama mode lets an LLM select evidence and build a cited extractive response. Neither mode lets a model-generated claim replace the source wording.

[Browser demo](https://melvyncodes.github.io/domain-rag/)

## Run

Requires Node.js 22+ for the CLI/tests. From the repo directory:

```sh
node rag.mjs "When are tools due?"
node rag.mjs "What is the weather today?"
node --test
```

For the browser, serve the folder with `python -m http.server 8000 --bind 127.0.0.1` and visit `http://127.0.0.1:8000`.

To use the generative evidence selector, install [Ollama](https://ollama.com/), run its local server, and have a model installed. Use the exact tag shown by `ollama list`:

```sh
node rag.mjs --model YOUR_INSTALLED_TAG "Where do I extend a borrowing period?"
```

The optional model path calls only the loopback Ollama API; no API key or hosted service is needed. You may need disk space and a one-time model download. Any model installation or server configuration is outside this repo.

## Retrieval and bounds

- Twelve attributed fictional rules support borrowing, access, safety, bookings, visits and storage. Synonym-aware ranking requires rule-specific terms. Questions about known out-of-scope topics and unresolved ties abstain.
- Retrieval is lexical plus a small curated synonym vocabulary, not dense semantic search. It can miss new phrasings or answer only part of a multi-part question. Check the source, especially before acting on safety guidance. The dataset is fictional, not real safety policy.
- The selector sees only retrieved passages and must return distinct IDs from that set. Malformed, partial or unavailable responses are not silently passed off as generated output. The CLI prints original cited passages, not model paraphrases.
- The fixture suite tests supported queries, abstentions, exact citations, API request formatting and rejected model outputs. Model requests are mocked in tests; measured performance on any downloaded model is not claimed.
