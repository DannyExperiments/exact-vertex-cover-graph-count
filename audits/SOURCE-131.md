# #131 / Q4002 — Verified source wording

**Verified on 1 December 2026.** The UC Santa Barbara eScholarship item opened in Chrome. Its “Concluding Remarks and Open Problems” link rendered the dissertation’s embedded PDF. I read §5.3, *Yes-Instances of Parameterized Vertex Deletion Problems*, on printed p. 222 (PDF p. 232). The first bullet reads, with formula spacing normalized. [Official thesis record](https://escholarship.org/uc/item/9646w20k) · [Dissertation p. 222](https://escholarship.org/content/qt9646w20k/qt9646w20k_noSplash_a999d89b7bf506c1036ca826b9719acc.pdf#page=232)

> Is there an algorithm for counting yes-instances of Vertex Cover that runs in time $2^{O(k^2)}n^{O(1)}$? How about in time $2^{o(n^2)}$?

The lead-in to the questions specifies labeled graphs by default. §4.4, Theorem 11, printed p. 206, states the existing $k^{O(k^2)}n^3$ arithmetic-operation algorithm for the number of labeled graphs on $[n]$ that have a vertex cover of size at most $k$. The packet’s deterministic bit-time guarantee answers the first question for that same graph class. When $k$ grows linearly with $n$, this guarantee can still be $2^{O(n^2)}$, so it gives no answer by itself to the adjacent $2^{o(n^2)}$ question. [Dissertation Theorem 11](https://escholarship.org/content/qt9646w20k/qt9646w20k_noSplash_a999d89b7bf506c1036ca826b9719acc.pdf#page=216)

Confidence is high in the exact question match. The standalone Hébert-Johnson–Lokshtanov manuscript listed as in preparation remains a historical-priority gap. Direct PDF requests returned an AWS WAF challenge or timed out. The campus landing page’s rendered document provided the primary evidence for this source check.
