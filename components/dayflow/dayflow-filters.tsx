"use client";
import { PLACE_CATEGORIES } from "@/lib/dayflow/state/types";
import { useDayFlowStore } from "@/lib/dayflow/state/store";
const labels = {
  cafe: "Coffee",
  restaurant: "Food",
  park: "Parks",
  gym: "Gyms",
  library: "Library",
  supermarket: "Groceries",
  pharmacy: "Pharmacy",
  cinema: "Cinema",
  museum: "Museum",
} as const;
export function DayFlowFilters() {
  const s = useDayFlowStore((x) => x.shared);
  const toggle = useDayFlowStore((x) => x.toggleCategory);
  const setRadius = useDayFlowStore((x) => x.setRadiusKm);
  const setEnv = useDayFlowStore((x) => x.setEnvironment);
  const setView = useDayFlowStore((x) => x.setView);
  return (
    <>
      <h2>Categories</h2>
      <div className="dayflow-categories">
        {PLACE_CATEGORIES.map((c) => (
          <button
            key={c}
            className={s.filters.categories.includes(c) ? "active" : ""}
            aria-pressed={s.filters.categories.includes(c)}
            onClick={()=>toggle(c)}
          >
            {labels[c]}
          </button>
        ))}
      </div>
      <div className="dayflow-toolbar">
        <div>
          <span>Distance</span>
          {([1, 2, 5, 10] as const).map((r) => (
            <button
              key={r}
              className={s.filters.radiusKm === r ? "active" : ""}
              aria-pressed={s.filters.radiusKm === r}
              onClick={()=>setRadius(r)}
            >
              {r} km
            </button>
          ))}
        </div>
        <div>
          <span>Environment</span>
          {(["all", "indoor", "outdoor"] as const).map((e) => (
            <button
              key={e}
              className={s.filters.environment === e ? "active" : ""}
              aria-pressed={s.filters.environment === e}
              onClick={()=>setEnv(e)}
            >
              {e}
            </button>
          ))}
        </div>
        <div>
          <span>View</span>
          {(["split", "map", "list"] as const).map((v) => (
            <button
              key={v}
              className={s.view.mode === v ? "active" : ""}
              aria-pressed={s.view.mode === v}
              onClick={()=>setView(v)}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
export { labels as CATEGORY_LABELS };
