import { instance } from "./api";

export const fetchCarById = async (carId: string): Promise<ApiCar> => {
  const { data } = await instance.get(`/cars/${carId}`);
  console.log(data);
  
  return data.data;
};

export const fetchCarBrands = async (): Promise<string[]> => {
  const { data } = await instance.get("/brands");
  return data.data;
}

// Define ApiCar type (adjust fields as needed)
export type ApiCar = {
  id: string;
  brand: string;
  model: string;
  year: number;
  // Add other fields as necessary
};

export const fetchAllCars = async( ): Promise<ApiCar[]> => {
    const { data } = await instance.get("/cars");
    return data.data;
}