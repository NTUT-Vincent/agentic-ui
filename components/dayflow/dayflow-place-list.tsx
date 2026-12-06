"use client";
import type { PlaceSummary } from "@/lib/dayflow/state/types";
import { useDayFlowStore } from "@/lib/dayflow/state/store";
import { CATEGORY_LABELS } from "./dayflow-filters";
export function DayFlowPlaceList({
  places,
  loading,
}: {
  places: PlaceSummary[];
  loading: boolean;
}) {
  const selected = useDayFlowStore((s) => s.shared.selection.placeId);
  const select = useDayFlowStore((s) => s.selectPlace);
  const sort = useDayFlowStore((s) => s.shared.filters.sortBy);
  const setSort = useDayFlowStore((s) => s.setSort);
  return (
    <div className="dayflow-results">
      <header>
        <div>
          <strong>Nearby</strong>
          <span>{places.length} places</span>
        </div>
        <select
          aria-label="Sort nearby places"
          value={sort}
          onChange={(e)=>setSort(e.target.value as "distance"|"name")}
        >
          <option value="distance">Nearest</option>
          <option value="name">Name</option>
        </select>
      </header>
      {loading ? (
        <div className="dayflow-empty">Loading nearby places…</div>
      ) : places.length === 0 ? (
        <div className="dayflow-empty">No places match these filters.</div>
      ) : (
        places.map((place) => (
          <button
            key={place.id}
            className={`dayflow-place ${selected === place.id ? "selected" : ""}`}
            aria-pressed={selected === place.id}
            onClick={()=>select(place.id)}
          >
            <div>
              <strong>{place.name}</strong>
              <span>
                {CATEGORY_LABELS[place.category]}, {place.environment}
              </span>
            </div>
            <span>
              {place.distanceMeters < 1000
                ? `${place.distanceMeters} m`
                : `${(place.distanceMeters / 1000).toFixed(1)} km`}
            </span>
          </button>
        ))
      )}
    </div>
  );
}
