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

export type FiltersProps = {
  brands: string[];
  brand: string;
  rentalPrice: string;
  minMileage: string;
  maxMileage: string;
  onBrandChange: (value: string) => void;
  onPriceChange: (value: string) => void;
  onMinMileageChange: (value: string) => void;
  onMaxMileageChange: (value: string) => void;
  onSearch: () => void;
};