# Type theory atlas: results and open problems in type theory

An interactive frontier map of **results about type theories**, from the simply typed λ-calculus to univalent
foundations. For each result it shows what is proved, what is only partly settled, what is conjectured or open,
and which statements have been refuted.

Live site: https://quantum-research-center.github.io/types/

Or open `index.html` locally in a browser. No build tools or dependencies are needed to view it.

## Branches

| Branch | Examples |
| --- | --- |
| Simple types and Curry–Howard | Curry–Howard, Tait's strong normalization, Statman's non-elementary equality, PSPACE-complete inhabitation, equivalence with sums |
| Polymorphism and System F | Girard's normalization, representable functions, parametricity, Reynolds' "not set-theoretic", undecidable F<: subtyping |
| Dependent types and paradoxes | Girard's and Hurkens' paradoxes, decidable MLTT conversion, extensional type theory, UIP independence, CoC and CIC normalization, Lean's proof irrelevance |
| Homotopy and univalent type theory | simplicial model, cubical type theory, canonicity and normalization, homotopy canonicity, ∞-topos models, higher inductive types, π₄(S³), semi-simplicial types |
| Inference, checking and unification | Hindley–Milner, DEXPTIME-completeness, polymorphic recursion, System F typability, rank-2 inference, higher-order unification and matching |
| Models and proof theory | Friedman completeness, normalization by evaluation, LCCC semantics and its coherence problem, initiality, models of System F, incompleteness |
| Linear, modal and resource-aware types | linear logic, MELL decidability, light linear logic, session types, quantitative and multimodal type theory, guarded recursion |
| Type systems of programming languages | type soundness, Standard ML, Java and Scala unsoundness, DOT, Java generics, TypeScript, RustBelt, gradual typing |

## Using the map

- Click a node, or use **Find a node**, to see its statement, what is still unknown, its connections and its sources.
- **Show → Only the frontier** keeps only partial, conjectured, open and claimed nodes.
- Track your own progress and notes per node. They are stored only in your browser; use **Save or restore my notes** to export a Markdown research log or a JSON backup.
- Every node has a page in `nodes/`. With JavaScript disabled, formulas remain readable as TeX source.
- Browse the same results as a grouped collection in [`theorems/`](theorems/index.html), with one page per result.

## Editing

The atlas uses [`data/types.json`](data/types.json).

- `nodes`: each result has an `id`, a `parent` (a branch or another result), a `status` (`established`, `partial`, `conjectured`, `open`, `claimed`, `refuted`),
  a short map `label`, a full `title`, a `statement`, an optional `unknown`, `sources` (keys into `papers`) and optional `links`
  (`depends`, `narrows`, `generalises`, `evades`, `related`). An optional `trajectory` adds a dated research history.
- `papers`: authors, year, title and URL.
- `layout`: which branches sit on the left and right of the map.

### Maths

Formulas and variables in the JSON files are TeX between `\\(` and `\\)` (the backslash is doubled in JSON), and MathJax sets them
on every page, in the map's labels and in its panels. Search, page titles and the downloaded log use their text form.
The build stops at maths outside TeX.

Every page loads MathJax 3.2.2 from `assets/mathjax/tex-svg.js` and the settings of quantumresearch.center. The copy is the
unmodified `es5/tex-svg.js` bundle from the `mathjax` npm package, distributed under the [Apache 2.0 license](assets/mathjax/LICENSE).

### Mathematical derivations

Both page collections include the same derivations. Each arrow in
[`data/derivations.json`](data/derivations.json) runs from a premise to a consequence.
The builder follows every incoming path back to its starting theorem. For example,
[strong normalization of the simply typed λ-calculus](nodes/sn-stlc.html#derivations) is derived from
System F, which is in turn derived from the Calculus of Constructions. Expand **Derive the premise** to see the earlier steps.

Use [`data/proofs.json`](data/proofs.json) for the mathematics. Key each starting argument by
its result ID and give it a `scope`. Key each subsequent proof by `from--to` using the IDs
from the corresponding edge, which supplies its scope and references. Each proof has a
`title` and `steps`. A string is a paragraph and an array of strings is a block of equations,
one per line. Write inline math as `\\(x_i\\)` in JSON. For a display, use an array such as
`["x = \\frac{1}{2}"]`. The builder supplies the display delimiters and aligns multi-line
equations at `&` when present. Double backslashes in JSON represent a single TeX backslash.

Any branch can have a long-form guide: put an HTML template at `data/introductions/<branch-id>.html`
with `$title`, `$results` and `$references` placeholders, styled by `assets/guide.css` and `assets/guide.js`.
The central page, [`nodes/types.html`](nodes/types.html), uses this for a beginner's introduction to type theory
with worked examples in Lean 4 ([`data/introductions/types.html`](data/introductions/types.html)).
Write a literal dollar sign in a template as `$$`.

Rebuild with

```sh
python3 build.py
```

The script validates the data (unknown parents, sources or relations fail the build), computes the layout and regenerates
`index.html`, `nodes/*.html`, and `theorems/*.html`. On every push to `main`, the workflow in `.github/workflows/pages.yml` rebuilds the map and deploys it to GitHub Pages.

Statuses summarise the cited literature. Each derivation specifies its assumptions and identifies
the theorems or lemmas it uses.
