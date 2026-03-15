
"use client";

import { useEffect, useState, useCallback } from "react";
import css from "./Catalog.module.css";
import { Car } from "@/types/car";
import { fetchBrands, fetchCars } from "@/lib/services";
import Filters from "@/componenets/Filters/Filters";
import CarCard from "@/componenets/CarCard/CarCard";

const Catalog = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [brands, setBrands] = useState<string[]>([]);

  const [brand, setBrand] = useState("");
  const [rentalPrice, setRentalPrice] = useState("");
  const [minMileage, setMinMileage] = useState("");
  const [maxMileage, setMaxMileage] = useState("");

  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [totalCars, setTotalCars] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);

const toggleFavorite = (id: string) => {
  setFavorites((prev) =>
    prev.includes(id)
      ? prev.filter((item) => item !== id)
      : [...prev, id]
  );
  };
  
  const loadCars = useCallback(
  async (currentPage: number, reset = false) => {
    try {
      setLoading(true);

      const data = await fetchCars({
        brand,
        rentalPrice,
        minMileage,
        maxMileage,
        page: currentPage,
        limit: 12,
      });

      setTotalCars(data.totalCars);
      
      if (reset) {
        setCars(data.cars);
      } else {
        setCars((prev) => [...prev, ...data.cars]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  },
  [brand, rentalPrice, minMileage, maxMileage]
);

  useEffect(() => {
    const loadBrands = async () => {
      try {
        const data = await fetchBrands();
        setBrands(data);
      } catch (error) {
        console.error(error);
      }
    };

    loadBrands();
  }, []);

  useEffect(() => {
    loadCars(page, page === 1);
  }, [page, loadCars]);

  const handleSearch = async () => {
    await loadCars(1, true);
    setPage(1);
  };

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  useEffect(() => {
  const saved = localStorage.getItem("favorites");

  if (saved) {
    setFavorites(JSON.parse(saved));
  }
}, []);

useEffect(() => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}, [favorites]);
  
  const hasMore = cars.length < totalCars;
  
  return (
      <div className={css.container}>
        <Filters
          brands={brands}
          brand={brand}
          rentalPrice={rentalPrice}
          minMileage={minMileage}
          maxMileage={maxMileage}
          onBrandChange={setBrand}
          onPriceChange={setRentalPrice}
          onMinMileageChange={setMinMileage}
          onMaxMileageChange={setMaxMileage}
          onSearch={handleSearch}
        />

        <ul className={css.list}>
          {cars.map((car) => (
            <CarCard key={car.id} car={car} isFavorite={favorites.includes(car.id)} onToggleFavorite={toggleFavorite} />
          ))}
        </ul>
      {cars.length > 0 && hasMore && (
        <button
          type="button"
          className={css.loadMore}
          onClick={handleLoadMore}
          disabled={loading}
        >
          {loading ? "Loading..." : "Load more"}
        </button>)    
}    
      </div>
  );
};

export default Catalog;