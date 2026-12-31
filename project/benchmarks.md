# Benchmarks

Tests verify whether a product is correct. Benchmarks measure how effectively it serves people and agents—and highlight its weakest areas so we know where to focus next.

## Results

These numbers come straight from the latest released versions in each repository, generated automatically with no manual entry.

<!--@include: ./benchmarks.table.md-->

**Tokens and characters** measure how much context an agent has to read and write to complete a task—less context means lower latency and cost. **Weakest group** calls out the category of test cases where the product performed worst.

::: warning How to read these numbers
All benchmark data is synthetic and the test cases were written by us. Use these figures to track progress from one version to the next—not to compare against other software or predict exact results on your own data.
:::

## Not measured yet

| Product | What's missing |
| --- | --- |
| Office | End-to-end completion rate across 50 agent tasks (requires a paid model) |
| Access | Whether an agent can connect a product using only our docs (requires a paid model) |
| Doc Parser | Layout and text fidelity per page (requires a public document corpus) |

The existing benchmarks also run deterministically without a live LLM. Evaluating real agents end-to-end is the next milestone.

## Run a benchmark yourself

From any product's repository:

```sh
pnpm install
pnpm bench                    # run on this version, weakest groups listed first
pnpm bench --against main     # compare against main on the same machine
```

Comparing against `main` reports whether each group got better, got worse, or showed no statistically meaningful change. Test cases live in `evals/`, and recorded baselines live in `evals/baselines/`.

Benchmark scores never block a pull request—otherwise people and agents would optimize for the score rather than for users. If a change lowers a score, the PR simply explains why the trade-off is worth it.
