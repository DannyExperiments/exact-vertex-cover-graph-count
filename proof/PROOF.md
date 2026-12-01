# Exact counting of labeled graphs of bounded vertex cover

We give a deterministic exact algorithm for counting simple labeled graphs with vertex cover number at most $k$ in $2^{O(k^2)}n^{O(1)}$ bit time. A greedy matchable set confines the minimum covers to at most $2k$ roles, and a label-scan dynamic program counts each graph once.

[Complete typeset proof](../paper/main.pdf) · [Source](../paper/main.tex) · [Submitted proof](SUBMITTED.md)

From any unmatched outside vertex the alternating search reaches matched left vertices only. The matching injects each newly added left cover vertex into a removed right vertex other than the starting vertex. Thus every minimum cover lies in the guessed core. Conditioning on greedy acceptance prefixes and the union of outside neighborhoods then suffices for lexicographic deduplication. This counts labelled graphs; it improves the parameter exponent of an existing FPT algorithm.
