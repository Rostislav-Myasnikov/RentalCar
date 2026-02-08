"use client";

import { useCarStore } from "@/lib/store/carStor";
import css from "./filter.module.css";
import { useState } from "react";
import Select from "react-select";

type Prop = {
  draft: string[];
};

type Option = {
  value: string;
  label: string;
};

export function Filter(draft: Prop) {
  const res = draft.draft;
  const options: Option[] = res.map((car) => ({
    value: car,
    label: car,
  }));

  const price: Option[] = [
    { value: "30", label: "30" },
    { value: "40", label: "40" },
    { value: "50", label: "50" },
    { value: "60", label: "60" },
    { value: "70", label: "70" },
    { value: "80", label: "80" },
    { value: "90", label: "90" },
    { value: "100", label: "100" },
  ];

  const [carBrand, setCarBrand] = useState<Option | null>(null);
  const [carPrice, setCarPrice] = useState<Option | null>(null);


  const setFilter = useCarStore((s) => s.setFilter);
  const fetchCars = useCarStore((s) => s.fetchCars);
  const handleSubmit = (formData: FormData) => {
    const values = {
      brand: carBrand?.value || "",
      rentalPrice: carPrice?.value || "",
      minMileage: formData.get("minMileage")?.toString(),
      maxMileage: formData.get("maxMileage")?.toString(),
    };
    setFilter(values);
    fetchCars(values);

  };

  return (
    <div className={css.filterContainer}>
      <form className={css.filterForm} action={handleSubmit}>
        <div className={css.brandSelect}>
          <label className={css.label} htmlFor="brand">
            Car brand
          </label>
          <Select
            classNamePrefix="react-select"
            options={options}
            value={carBrand}
            instanceId="car-brand-select"
            onChange={setCarBrand}
            isClearable
            placeholder="Choose a brand"
            classNames={{
              menuList: () => css.menuList,
            }}
            styles={{
              control: (base) => ({
                ...base,
                height: "44px",
                backgroundColor: "#f7f7f7",
                borderRadius: "12px",
                borderColor: "transparent",
                boxShadow: "none",
                "&:hover": {
                  borderColor: "transparent",
                },
              }),
              placeholder: (base) => ({
                ...base,
                color: "#101828",
                fontWeight: "500",
                fontSize: "16px",
                lineHeight: "1.25",
              }),
              option: (base) => ({
                ...base,
                color: "gray",
                fontWeight: "500",
                fontSize: "16px",
                lineHeight: "1,25",
              }),
              menuList: (base) => ({
                ...base,
                border: "1px solid #F7F7F7",
                borderRadius: "12px",
              }),
            }}
            components={{
              IndicatorSeparator: null,
            }}
          />
        </div>
        <div>
          <label className={css.label} htmlFor="rentalPrice">
            Price/ 1 hour
          </label>
          <Select
            classNamePrefix="react-select"
            
            options={price}
            value={carPrice}
            instanceId="car-price-select"
            onChange={setCarPrice}
            isClearable
            placeholder="Choose a price"
            classNames={{
              menuList: () => css.menuList,
            }}
            styles={{
              control: (base) => ({
                ...base,
                width: "204px",
                height: "44px",
                backgroundColor: "#f7f7f7",
                borderRadius: "12px",
                borderColor: "transparent",
                boxShadow: "none",
                "&:hover": {
                  borderColor: "transparent",
                },
              }),
              placeholder: (base) => ({
                ...base,
                color: "#101828",
                fontWeight: "500",
                fontSize: "16px",
                lineHeight: "1.25",
              }),
              option: (base) => ({
                ...base,
                color: "gray",
                fontWeight: "500",
                fontSize: "16px",
                lineHeight: "1,25",
              }),
              menuList: (base) => ({
                ...base,
                border: "1px solid #F7F7F7",
                borderRadius: "12px",
              }),
            }}
            components={{
              IndicatorSeparator: null,
            }}
          />
          {/* <select className={css.select} id="rentalPrice" name="rentalPrice">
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
          </select> */}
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
        <button className={css.button} type="submit">
          Search
        </button>
      </form>
    </div>
  );
}
