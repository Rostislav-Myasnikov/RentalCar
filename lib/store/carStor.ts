import { create } from "zustand";
import { api } from "@/lib/Api/api";
import { Car, CarCatalog } from "@/types/car";

type Filter = {
  brand?: string;
  rentalPrice?: string;
  minMileage?: string;
  maxMileage?: string;
};

type CarStore = {
  filter: Filter;
  carBrand: string[];
  page: number;
  totalPages: number;
  cars: Car[];
  isLoading: boolean;
  init: (data: CarCatalog) => void;
  reset: () => void;
  loadMore: () => Promise<void>;
  setFilter: (filter: Filter) => void;
  fetchCars: (filter: Filter) => Promise<void>
};

export const useCarStore = create<CarStore>((set) => ({
  filter: {},
  carBrand: [],
  page: 1,
  totalPages: 1,
  cars: [],
  isLoading: false,

  setFilter: (filter) => {
    set((s) => ({ filter: { ...s.filter, ...filter } }));
  },

  init: (data) =>
    set({
      cars: data.cars,
      page: Number(data.page),
      totalPages: Number(data.totalPages),
    }),

  reset: () =>
    set({
      filter: {},
      page: 1,
      totalPages: 1,
      cars: [],
      isLoading: false,
    }),

  loadMore: async () => {
  const { page, totalPages, cars, filter } = useCarStore.getState();

  if (page >= totalPages) return;

  set({ isLoading: true });

  const nextPage = page + 1;

  const res = await api.get<CarCatalog>("/cars", {
    params: {
      page: nextPage,
      ...filter,
    },
  });

  set({
    cars: [...cars, ...res.data.cars],
    page: nextPage,
    totalPages: res.data.totalPages,
    isLoading: false,
  });
},
fetchCars: async (filter) => {
  set({
    isLoading: true,
    page: 1,
  });

  const res = await api.get<CarCatalog>("/cars", {
    params: {
      page: 1,
      ...filter,
    },
  });

  set({
    cars: res.data.cars,
    totalPages: res.data.totalPages,
    isLoading: false,
  });
},

}));
