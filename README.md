# Workshop Handbook

Search a fictional workshop handbook. Answers quote matching rules and carry source IDs so you can check the evidence.

Enter “When are tools due?” and choose **Find rules**. The question becomes tools and due. L1 contains both words, and L2 contains due. The first result quotes the Friday noon deadline and the second quotes the related renewal rule. Matching words are highlighted. Select **View source L1** to jump to the full rule.

## How it works

The handbook array stores four invented rules alongside stable source IDs. terms turns a sentence into a set of different lowercase words and drops common question words. analyze compares the question with every rule. A word shared by fewer rules adds more to the score. The highest two positive scores supply the answer text in rank order. Equal scores keep handbook order. This is extractive retrieval-augmented answering: the program builds a response by selecting source sentences verbatim.

The browser processes input in memory. Refreshing restores the sample. No accounts, API keys or dependencies.

## Run locally

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and visit http://localhost:8000/. Run `node --test` with Node 22 or later for the model tests.

## Files and limits

Read index.html for the form, model.mjs for the calculations and app.mjs for the display. Exact English word matching can miss synonyms or return loosely related rules. Scores measure overlap, not truth. Fixed fictional documents, no external model, embeddings or generated paraphrases.

## Design reference

[Pagefind's search UI](https://pagefind.app/docs/ui/) informed the result excerpts and highlighted search terms. Each matching rule links to its own entry in the handbook.
