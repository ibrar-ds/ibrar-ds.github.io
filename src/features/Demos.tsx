"use client";
import Link from "next/link";
import { useState } from "react";
import { findRoute, paths, stops } from "@/lib/routes";
import RouteMap from "@/components/RouteMap";
export function CampusDemo() {
  const [closed, set] = useState<number[]>([]);
  const route = findRoute(closed);
  const nodes = [0];
  for (const index of route?.edges ?? []) {
    const { from, to } = paths[index];
    nodes.push(nodes.at(-1) === from ? to : from);
  }
  return (
    <section id="demo" className="demo">
      <span className="eyebrow">Interactive demo</span>
      <h2>Reroute a campus walk</h2>
      <p>
        Close paths on this illustrative map. A* searches for the lowest total
        cost from Gate to Lab. The numbers are example costs, not travel times.
      </p>
      <RouteMap active={route?.edges ?? []} closed={closed} />
      <p role="status">
        {route
          ? "Cost " +
            route.cost +
            " · " +
            nodes.map((i) => stops[i].name).join(" → ")
          : "No open route. Reopen a path to continue."}
      </p>
      <fieldset className="my-5">
        <legend className="font-bold mb-2">Closed paths</legend>
        <div className="grid sm:grid-cols-2 gap-2">
          {paths.map(({ from, to, cost }, i) => (
            <label key={i} className="flex gap-3 items-center py-1">
              <input
                className="size-5"
                type="checkbox"
                checked={closed.includes(i)}
                onChange={(e) =>
                  set(
                    e.target.checked
                      ? [...closed, i]
                      : closed.filter((x) => x !== i),
                  )
                }
              />
              {stops[from].name} to {stops[to].name} ({cost})
            </label>
          ))}
        </div>
      </fieldset>
      <button className="btn" onClick={() => set([])}>
        Reopen all paths
      </button>
    </section>
  );
}
export function RetailDemo() {
  const [cost, set] = useState(2);
  return (
    <section id="demo" className="demo">
      <span className="eyebrow">Interactive demo</span>
      <h2>What would false alarms cost?</h2>
      <p>
        At a cutoff of 0.50, the historical model flagged 935 customers who
        returned anyway. Suppose each flagged customer received one offer with a
        fixed outreach cost.
      </p>
      <label className="block mt-5" htmlFor="cost">
        Illustrative cost per contact · £{cost.toFixed(2)}
      </label>
      <input
        id="cost"
        type="range"
        className="w-full h-10"
        min={0}
        max={10}
        step={0.5}
        value={cost}
        onChange={(e) => set(e.target.valueAsNumber)}
      />
      <p role="status">
        Cost for 935 false alarms{" "}
        <strong className="block text-3xl text-[var(--accent)]">
          {(935 * cost).toLocaleString("en-GB", {
            style: "currency",
            currency: "GBP",
          })}
        </strong>
      </p>
      <p className="my-4">
        This scenario estimates spending only. It cannot measure the effect of
        an offer on retention.
      </p>
      <Link className="underline" href="/#playground">
        Explore different thresholds with synthetic scores
      </Link>
    </section>
  );
}
