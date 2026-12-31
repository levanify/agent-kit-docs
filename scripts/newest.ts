/** The highest plain version among tags. Anything like `0.1.0-beta.5` does not count. */
export function newest(tags: readonly string[]): string | undefined {
  const parts = (version: string) => version.split(".").map(Number);
  return tags
    .flatMap((tag) => /^v?(\d+\.\d+\.\d+)$/.exec(tag)?.[1] ?? [])
    .sort((a, b) => {
      const [x, y] = [parts(a), parts(b)];
      return (y[0] ?? 0) - (x[0] ?? 0) || (y[1] ?? 0) - (x[1] ?? 0) || (y[2] ?? 0) - (x[2] ?? 0);
    })[0];
}
