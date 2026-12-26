"use client";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { samples, classify, percent } from "@/lib/model";
import { RotateCcw } from "lucide-react";
const Chart = dynamic(() => import("./Chart"), {
  ssr: false,
  loading: () => <p>Counts are shown in the table.</p>,
});
export default function Playground() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, margin: "180px" });
  const [threshold, set] = useState(0.5);
  const result = classify(samples, threshold);
  const { tp, tn, fp, fn, precision, recall } = result;
  return (
    <section className="block" id="playground">
      <span className="eyebrow">Playground</span>
      <h2>Adjust the decision threshold</h2>
      <p>Illustrative data · no trained model</p>
      <p className="mt-4">
        Flag a customer if their score meets or exceeds the threshold. Lower it
        to catch more potential departures. Raise it to reduce false alarms.
      </p>
      <div className="grid12 mt-8">
        <div className="col-span-6">
          <div className="flex items-center justify-between flex-wrap">
            <label htmlFor="threshold">
              Threshold <strong>{threshold.toFixed(2)}</strong>
            </label>
            <button className="btn" onClick={() => set(0.5)}>
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
          <input
            id="threshold"
            className="w-full my-5 h-7"
            style={{ accentColor: "var(--accent)" }}
            type="range"
            min="0"
            max="1"
            step=".01"
            value={threshold}
            onChange={(e) => set(e.target.valueAsNumber)}
          />
          <p aria-live="polite">
            Precision {percent(precision)} · Recall {percent(recall)}
          </p>
          <table className="w-full text-left mt-5 text-base">
            <caption className="text-left font-bold mb-3">
              Confusion matrix
            </caption>
            <thead>
              <tr>
                <th scope="col">Actual</th>
                <th scope="col">Flagged</th>
                <th scope="col">Clear</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Left</th>
                <td>{tp} (TP)</td>
                <td>{fn} (FN)</td>
              </tr>
              <tr>
                <th scope="row">Stayed</th>
                <td>{fp} (FP)</td>
                <td>{tn} (TN)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div ref={ref} aria-hidden="true" className="col-span-6 h-60 min-w-0">
          {visible && <Chart values={[tp, fp, tn, fn]} />}
        </div>
      </div>
      <p className="mt-6">
        Precision tells you how many flagged customers actually left. Recall
        tells you how many departures you caught. With no flags, precision is
        undefined.
      </p>
    </section>
  );
}
