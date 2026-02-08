export type Car = {
  id: string;
  year: number;
  brand: string;
  model: string;
  type: string;
  img: string;
  description: string;
  fuelConsumption: string;
  engineSize: string;
  accessories: string[];
  functionalities: string[];
  rentalPrice: string;
  rentalCompany: string;
  address: string;
  rentalConditions: string[];
  mileage: number;
};

export type CarCatalog = {
  cars: Car[];
  totalCars: number;
  page: number;
  totalPages: number;
};

export type CarById = {
  id: string,
  year:number,
  brand: string,
  model: string,
  type: string,
  img:string,
  description: string,
  fuelConsumption:string,
  engineSize: string,
  accessories: string[],
  functionalities: string[],
  rentalPrice: string,
  rentalCompany:string,
  address: string,
  rentalConditions: string[],
  mileage: number
}