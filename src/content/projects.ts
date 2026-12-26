import { publish } from "@/lib/validate";
import { profile } from "./profile";
export const projects = publish([
  {
    slug: "retainiq",
    title: "RetainIQ",
    repo: profile.github + "/RetainIQ",
    summary: "Which customers are likely to stop buying in the next 90 days?",
    metrics: [
      { label: "Precision", value: "72.81%" },
      { label: "Recall", value: "83.72%" },
    ],
    sections: {
      Decision:
        "A retailer has a limited outreach budget. Ranking customers by the risk of inactivity helps decide which accounts to review first.",
      "Data and preparation":
        "The analysis uses historical Online Retail II transactions. Access requires a separately sourced workbook under its original terms. No buyer records are distributed here. Customer features use past transactions only. Missing values use training-set medians.",
      "Model selection":
        "I compared logistic regression, random forest and XGBoost over four chronological validation periods. Logistic regression had the highest mean average precision (0.8053), narrowly ahead of XGBoost (0.8027). That gap alone is too small to establish superiority.",
      "Holdout results":
        "The project reports 5,281 buyers at the 9 September 2011 cutoff. At a 0.50 threshold, 935 flagged buyers returned and 487 inactive buyers were missed. Predicting the training inactivity rate for everyone gave a Brier score of 0.2477. Logistic regression reduced it to 0.1811. Lower scores indicate smaller probability errors.",
      "Limits and next step":
        "High risk scores overstated inactivity. I would check calibration on a later cohort before setting a campaign budget. This evaluation cannot tell us whether contacting someone changes their behavior.",
      Reproduce:
        "See docs/CHURN_TRAINING.md and docs/EVALUATION.md in the repository. Prepare the private partitions, build the 90-day features and train with the same horizon. The Streamlit dashboard runs locally.",
    },
  },
  {
    slug: "smart-campus-agent",
    title: "SmartCampusAgent",
    repo: profile.github + "/SmartCampusAgent",
    summary: "How can a campus route adapt when a path closes?",
    sections: {
      Decision:
        "Find a route between campus landmarks while respecting known closures.",
      "Graph preparation":
        "The project represents locations and paths as a weighted graph. The campus map and blocked paths come from project JSON files. Consult the author before reusing the map or artwork.",
      Search:
        "A* prioritizes candidate stops by adding cost already incurred to an estimate of the remaining distance. The interface shows a route for the chosen start and destination.",
      "Evaluation plan":
        "Compare route costs with Dijkstra’s algorithm on the same graph, including disconnected destinations and closures. The estimate needs to be compatible with edge costs for an optimality guarantee. Travel times have not been validated.",
      Reproduce:
        "Install the repository requirements and run main.py. Select two landmarks and compare paths with and without a blocked connection.",
    },
  },
]);
