# Benchmarks

Tests say whether a product is correct. A benchmark says how well it serves people and agents, and where it is weakest. We show the weak places too, because that is where the next change helps most.

## Results

These are the numbers of the released versions. They come from the repositories, and nobody types them in.

<!--@include: ./benchmarks.table.md-->

**Tokens and characters** are what an agent has to read and write for a job. What it does not have to read costs no money and no time. The **weakest group** is the kind of case that went worst.

::: warning What these numbers are not
All data is made up, and we chose the cases. So the numbers compare one version of a product with the next one. They do not compare it with other software, and they do not promise what you will see with your data.
:::

## Not measured yet

| | What is missing |
| --- | --- |
| Office | Whether an agent finishes its 50 example tasks. That needs a paid model |
| Access | Whether an agent can connect a product with our guide alone. That needs a paid model |
| Doc Parser | How much of a page survives. That needs a public collection of documents |

For the others too, no model was used. What a real agent achieves with them is the next step.

## Run one yourself

In the repository of a product:

```sh
pnpm install
pnpm bench                    # this version, with the weakest groups first
pnpm bench --against main     # and the version on main, on the same computer
```

The second command says for each group: better, worse, or no difference shown. The cases are in `evals/`, and the results that were kept in `evals/baselines/`.

A result never stops a change. Otherwise people and agents would work for the number, and not for you. Who makes something worse says in the pull request why it is worth it.
