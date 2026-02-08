"use client";

import { useCarStore } from "@/lib/store/carStor";
import css from "./filter.module.css";

type Prop = {
  draft: string[];
};

export function Filter(draft: Prop) {
  const res = draft.draft;
  const setFilter = useCarStore((s) => s.setFilter);
  const fetchCars = useCarStore((s) => s.fetchCars);
  const handleSubmit = (formData: FormData) => {
    const values = {
      brand: formData.get("brand")?.toString(),
      rentalPrice: formData.get("rentalPrice")?.toString(),
      minMileage: formData.get("minMileage")?.toString(),
      maxMileage: formData.get("maxMileage")?.toString(),
    };
    setFilter(values);
    fetchCars(values);
  };

  return (
    <div className={css.filterContainer}>
      <form className={css.filterForm} action={handleSubmit}>
        <div>
          <label className={css.label} htmlFor="brand">
            Car brand
          </label>
          <select className={css.select} id="brand" name="brand">
            <option value="">Choose a brand</option>
            {res.map((brand) => (
              <option value={brand} key={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={css.label} htmlFor="rentalPrice">
            Price/ 1 hour
          </label>
          <select className={css.select} id="rentalPrice" name="rentalPrice">
            <option value={""}>Choose a price</option>

            <option value={"30"} label="30">
              30
            </option>
            <option value={"40"} label="40">
              40
            </option>
            <option value={"50"} label="50">
              50
            </option>
            <option value={"60"} label="60">
              60
            </option>
            <option value={"70"} label="70">
              70
            </option>
            <option value={"80"} label="80">
              80
            </option>
            <option value={"90"} label="90">
              90
            </option>
            <option value={"100"} label="100">
              100
            </option>
          </select>
        </div>
        <label htmlFor="Mileage" className={css.labelInput}>
          Car mileage / km
          <div className={css.inputContainer}>
            <input
              name="minMileage"
              type="text"
              pattern="[0-9]*"
              placeholder="From"
              className={css.inputFrom}
            />
            <input
              name="maxMileage"
              type="text"
              pattern="[0-9]*"
              placeholder="To"
              className={css.inputTo}
            />
          </div>
        </label>
        <button className={css.button} type="submit">Search</button>
      </form>
    </div>
  );
}
