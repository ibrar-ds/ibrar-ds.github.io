export type Demo = ReadonlyArray<readonly [number, 0 | 1]>;
export const samples: Demo = [
  [0.93, 1],
  [0.87, 1],
  [0.82, 0],
  [0.75, 1],
  [0.68, 1],
  [0.62, 0],
  [0.55, 1],
  [0.49, 0],
  [0.43, 1],
  [0.31, 0],
  [0.29, 0],
  [0.23, 1],
  [0.18, 0],
  [0.13, 0],
  [0.09, 0],
  [0.04, 0],
];
export function classify(rows: Demo, t: number) {
  let tp = 0,
    tn = 0,
    fp = 0,
    fn = 0;
  for (const [score, actual] of rows) {
    if (score >= t) {
      if (actual) tp++;
      else fp++;
    } else if (actual) fn++;
    else tn++;
  }
  return {
    tp,
    tn,
    fp,
    fn,
    precision: tp + fp ? tp / (tp + fp) : null,
    recall: tp + fn ? tp / (tp + fn) : null,
  };
}
export function percent(n: number | null) {
  return n === null ? "N/A" : (n * 100).toFixed(1) + "%";
}
