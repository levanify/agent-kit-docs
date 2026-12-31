/** What the page of benchmarks shows of a result that `pnpm bench` of an SDK kept. */
export const TABLE = "project/benchmarks.table.md";

export interface Benchmark {
  question: string;
  metrics: Record<string, { unit: string; better: "higher" | "lower" }>;
  main: string;
  cases: { group: string; values: Record<string, number> }[];
}
interface Row {
  id: string;
  name: string;
  result: Benchmark;
}

const mean = (values: number[]): number =>
  values.reduce((sum, value) => sum + value, 0) / values.length;

/** 0.827 of a share is 83%, and 54195 characters are 54,200 characters. */
export function inWords(value: number, unit: string): string {
  if (unit === "share") return `${Math.round(value * 100)}%`;
  const rounded = value >= 1000 ? Math.round(value / 100) * 100 : Math.round(value * 10) / 10;
  return `${rounded.toLocaleString("en-US")} ${unit}`;
}

/** The mean of all cases and the weakest group, because that is where work helps most. */
export function summary({ metrics, main, cases }: Benchmark) {
  const metric = metrics[main];
  if (!metric || !cases.length) throw new Error(`There is no result for "${main}".`);
  const groups = Map.groupBy(cases, ({ group }) => group);
  const means = [...groups].map(([group, ofIt]) => ({
    group,
    value: mean(ofIt.map(({ values }) => values[main] ?? Number.NaN)),
  }));
  means.sort((a, b) => (metric.better === "higher" ? a.value - b.value : b.value - a.value));
  const [weakest] = means;
  if (!weakest || means.some(({ value }) => Number.isNaN(value)))
    throw new Error(`A case has no "${main}".`);
  // A model reads all tools together. The mean of single ones would say nothing.
  const unit = metric.unit.startsWith("per ") ? `${main} ${metric.unit}` : metric.unit;
  const everything = means.find(({ group }) => group === "everything");
  return {
    all: inWords(everything?.value ?? mean(cases.map(({ values }) => values[main] ?? 0)), unit),
    better: metric.better,
    weakest: everything ? "" : `${weakest.group}: ${inWords(weakest.value, unit)}`,
    cases: cases.length,
  };
}

export function benchmarkTable(rows: Row[]): string {
  const table = (better: "higher" | "lower") =>
    rows
      .map(({ id, name, result }) => ({ id, name, result, ...summary(result) }))
      .filter((row) => row.better === better)
      .map(({ id, name, result, all, weakest, cases }) => {
        const page = id === "kit" ? "/integrate/kit" : `/sdks/${id}`;
        return `| [${name}](${page}) %${id}% | ${result.question} | **${all}** | ${weakest} | ${cases} |`;
      })
      .join("\n");
  const head = `| | Question | Result | Weakest group | Cases |
| --- | --- | --- | --- | --- |`;
  return `<!-- Written by \`pnpm versions\` from the releases. Do not change it by hand. -->

### How well it works: more is better

${head}
${table("higher")}

### What it costs: less is better

${head}
${table("lower")}
`;
}
