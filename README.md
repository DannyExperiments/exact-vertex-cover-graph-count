# Exact counting of labeled graphs of bounded vertex cover

[![Exact diagnostic](https://github.com/DannyExperiments/exact-vertex-cover-graph-count/actions/workflows/diagnostics.yml/badge.svg)](https://github.com/DannyExperiments/exact-vertex-cover-graph-count/actions/workflows/diagnostics.yml) [![Partial Lean verification](https://github.com/DannyExperiments/exact-vertex-cover-graph-count/actions/workflows/lean.yml/badge.svg)](https://github.com/DannyExperiments/exact-vertex-cover-graph-count/actions/workflows/lean.yml) [![PDF build](https://github.com/DannyExperiments/exact-vertex-cover-graph-count/actions/workflows/pdf.yml/badge.svg)](https://github.com/DannyExperiments/exact-vertex-cover-graph-count/actions/workflows/pdf.yml) [![Repository verification](https://github.com/DannyExperiments/exact-vertex-cover-graph-count/actions/workflows/verify.yml/badge.svg)](https://github.com/DannyExperiments/exact-vertex-cover-graph-count/actions/workflows/verify.yml) [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24722042-blue)](https://doi.org/10.5281/zenodo.24722042)

We give a deterministic exact algorithm for counting simple labeled graphs with vertex cover number at most $k$ in $2^{O(k^2)}n^{O(1)}$ bit time. A greedy matchable set confines the minimum covers to at most $2k$ roles, and a label-scan dynamic program counts each graph once. The dissertation’s separate $2^{o(n^2)}$-time question remains open here.

[Paper](paper/main.pdf) · [Proof](proof/PROOF.md) · [Original question](https://escholarship.org/content/qt9646w20k/qt9646w20k_noSplash_a999d89b7bf506c1036ca826b9719acc.pdf#page=232) · [Literature review](audits/LITERATURE.md)

## Illustrated example

![Animated mathematical illustration](figures/guide.gif)

[Interactive guide](figures/guide.html)

The left vertices are cover roles. Matched right vertices sit in the middle. The far-right unmatched vertex reaches its matched neighbors along alternating edges. Any minimum cover excludes the unmatched vertex and uses only core roles.

## Verification

Lean checks the exterior-neighborhood-union covering equivalence and the strict exchange arithmetic. [Reproducibility](REPRODUCIBILITY.md) · [Evidence](CLAIMS_EVIDENCE_MATRIX.md) · [Status](STATUS.md)
