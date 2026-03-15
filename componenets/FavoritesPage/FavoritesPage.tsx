"use client";

import { useEffect, useState } from "react";
import css from "./FavoritesPage.module.css";
import { Car } from "@/types/car";
import { fetchCars } from "@/lib/services";
import CarCard from "@/componenets/CarCard/CarCard";

const FavoritesPage = () => {
  const [favoriteCars, setFavoriteCars] = useState<Car[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) {
      setFavoriteIds(JSON.parse(saved));
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const loadFavoriteCars = async () => {
      if (favoriteIds.length === 0) {
        setFavoriteCars([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        const data = await fetchCars({
          limit: 100,
          page: 1,
        });

        const filteredCars = data.cars.filter((car: Car) =>
          favoriteIds.includes(car.id)
        );

        setFavoriteCars(filteredCars);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadFavoriteCars();
  }, [favoriteIds]);

  const toggleFavorite = (id: string) => {
    const updatedFavorites = favoriteIds.includes(id)
      ? favoriteIds.filter((item) => item !== id)
      : [...favoriteIds, id];

    setFavoriteIds(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));

    setFavoriteCars((prev) => prev.filter((car) => car.id !== id));
  };

  if (loading) {
    return <div className={css.container}>Loading...</div>;
  }

  return (
    <section className={css.section}>
      <div className={css.container}>
        <h1 className={css.title}>Favorites</h1>

        {favoriteCars.length === 0 ? (
          <p className={css.empty}>You don’t have favorite cars yet.</p>
        ) : (
          <ul className={css.list}>
            {favoriteCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                isFavorite={favoriteIds.includes(car.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default FavoritesPage;