import css from "./CarDetails.module.css";
import BookingForm from "@/componenets/BookingForm/BookingForm";
import { Car } from "@/types/car";
import Image from "next/image";

type CarDetailsProps = {
  car: Car;
};

const CarDetails = ({ car }: CarDetailsProps) => {
  const addressParts = car.address.split(",");
  const city = addressParts[1]?.trim() || "";
  const country = addressParts[2]?.trim() || "";

  return (
    <section className={css.section}>
      <div className={css.container}>
        <div className={css.grid}>
          <div className={css.left}>
             <Image
              src={car.img}
              alt={`${car.brand} ${car.model}`}
                    className={css.image}
                    width={640}
                    height={512}
            />
            <BookingForm />
          </div>

          <div className={css.right}>
            <div className={css.titleRow}>
              <h1 className={css.title}>
                {car.brand} {car.model}, {car.year}
              </h1>
              <span className={css.id}>Id: {car.id.slice(0, 4)}</span>
            </div>

            <p className={css.meta}>
              {city}, {country} <span className={css.dot}>•</span> Mileage:{" "}
              {car.mileage.toLocaleString("uk-UA")} km
            </p>

            <p className={css.price}>${car.rentalPrice}</p>

            <p className={css.description}>{car.description}</p>

            <div className={css.block}>
              <h2 className={css.blockTitle}>Rental Conditions:</h2>
              <ul className={css.list}>
                {car.rentalConditions.map((item) => (
                  <li key={item}><svg width="24" height="24">
  <use href="/sprite.svg#icon-check" />
</svg><span>{item}</span></li>
                ))}
              </ul>
            </div>

            <div className={css.block}>
              <h2 className={css.blockTitle}>Car Specifications:</h2>
              <ul className={css.list}>
                <li><svg  className={css.icon} width="24" height="24">
               <use href="/sprite.svg#icon-calendar" />
               </svg><span>Year: {car.year}</span></li>
                <li><svg  className={css.icon} width="24" height="24">
               <use href="/sprite.svg#icon-car" />
               </svg><span>Type: {car.type}</span></li>
                <li><svg  className={css.icon} width="24" height="24">
               <use href="/sprite.svg#icon-fuel" />
               </svg><span>Fuel Consumption: {car.fuelConsumption}</span></li>
                <li><svg  className={css.icon} width="24" height="24">
               <use href="/sprite.svg#icon-settings" />
               </svg><span>Engine Size: {car.engineSize}</span></li>
              </ul>
            </div>

            <div className={css.block}>
              <h2 className={css.blockTitle}>Accessories and functionalities:</h2>
              <ul className={css.list}>
                {[...car.accessories, ...car.functionalities].map((item) => (
                  <li key={item}><svg  className={css.icon} width="24" height="24">
  <use href="/sprite.svg#icon-check" />
</svg><span>{item}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CarDetails;