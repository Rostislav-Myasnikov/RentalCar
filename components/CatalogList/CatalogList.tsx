"use client";

import { useCarStore } from "@/lib/store/carStor";
import Card from "../Card/Card";
import { CarCatalog } from "@/types/car";
import { useEffect } from "react";
import css from "./CatalogList.module.css"

type Prop = {
  draft: CarCatalog;
};

export default function CatalogList({ draft }: Prop) {
  const { cars, page, totalPages, isLoading, init, loadMore } = useCarStore();
  useEffect(() => {
    init(draft);
  }, [draft, init]);

  return (
    <div className={css.cardList}>
      <ul className={css.cardList}>
        {cars.map((car, index) => (
          <Card key={`${car.id}-${index}`} car={car} />
        ))}
      </ul>
      {page < totalPages && (
        <button className={css.button} onClick={loadMore} disabled={isLoading}>
          {isLoading ? "Loading..." : "Load more"}
        </button>
      )}
    </div>
  );
}
