import css from "./CarCard.module.css";
import { Car } from "@/types/car";
import Image from "next/image";
import Link from "next/link";

type CarCardProps = {
  car: Car;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
};

const CarCard = ({ car, isFavorite, onToggleFavorite }: CarCardProps) => {
  const city = car.address.split(",")[1]?.trim() || "";
  const country = car.address.split(",")[2]?.trim() || "";

  return (
    <li className={css.card}>
     <div className={css.imageWrapper}>
  <Image
    src={car.img}
    alt={`${car.brand} ${car.model}`}
    className={css.image}
    width={276}
    height={268}
  />

  <button
    className={css.favoriteButton}
    onClick={() => onToggleFavorite?.(car.id)}
    aria-label="Add to favorites"
  >
    <svg width={24} height={24}>
      <use
        href={
          isFavorite
            ? "/sprite.svg#icon-heart-filled"
            : "/sprite.svg#icon-heart"
        }
      />
    </svg>
  </button>
</div>
      <div className={css.info}>
        <div className={css.topRow}>
          <h2 className={css.title}>
            {car.brand} <span className={css.model}>{car.model}</span>, {car.year}
          </h2>
          <p className={css.price}>${car.rentalPrice}</p>
        </div>

        <p className={css.meta}>
          {city} | {country} | {car.rentalCompany}
        </p>
        <p className={css.meta}>
          {car.type} | {car.mileage.toLocaleString("uk-UA")} km
        </p>

        <div className={css.footer}>
          <Link href={`/catalog/${car.id}`} className={css.button}>
            Read more
          </Link>
        </div>
      </div>
    </li>
  );
};

export default CarCard;