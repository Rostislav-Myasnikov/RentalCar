import { CarById, CarCatalog } from "@/types/car";
import axios from "axios";

export const api = axios.create({
  baseURL: "https://car-rental-api.goit.global",
});

export type CarCategory = {
  brand?: string;
  rentalPrice?: string;
  minMileage?: string;
  maxMileage?: string;
  limit?: string;
  page?: number;
};

export  async function getCars(
  params: CarCategory,
): Promise<CarCatalog> {
  const res = await api.get<CarCatalog>("/cars", {
    params: {
      ...params,
      page: params.page ?? 1,
      limit: 12,
    },
  });
  return res.data;
}

export  async function getBrands():Promise<string[]> {
  const res = await api.get<string[]>('/brands', )
  return res.data
}

export async function getCarById(id:string):Promise<CarById> {
  const res = await api.get<CarById>(`/cars/${id}`)
  return res.data
}