import { Car } from "@/types/car";


const BASE_URL = "https://car-rental-api.goit.global";

type FetchCarsParams = {
  brand?: string;
  rentalPrice?: string;
  minMileage?: string;
  maxMileage?: string;
  page?: number;
  limit?: number;
};

// type FetchCarsResponse = {
//   cars: Car[];
//   totalCars: number;
// };

export const fetchCars = async ({
  brand = "",
  rentalPrice = "",
  minMileage = "",
  maxMileage = "",
  page = 1,
  limit = 12,
}: FetchCarsParams) => {
  const searchParams = new URLSearchParams();

  if (brand) searchParams.append("brand", brand);
  if (rentalPrice) searchParams.append("rentalPrice", rentalPrice);
  if (minMileage) searchParams.append("minMileage", minMileage);
  if (maxMileage) searchParams.append("maxMileage", maxMileage);

  searchParams.append("page", String(page));
  searchParams.append("limit", String(limit));

  const res = await fetch(
    `https://car-rental-api.goit.global/cars?${searchParams.toString()}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch cars");
  }

  return res.json();
};

export const fetchBrands = async (): Promise<string[]> => {
  const res = await fetch(`${BASE_URL}/brands`);

  if (!res.ok) {
    throw new Error("Failed to fetch brands");
  }

  return res.json();
};

export const getCarById = async (id: string): Promise<Car> => {
  const res = await fetch(`${BASE_URL}/cars/${id}`);

  if (!res.ok) {
    throw new Error("Failed to fetch car");
  }

  return res.json();
};

