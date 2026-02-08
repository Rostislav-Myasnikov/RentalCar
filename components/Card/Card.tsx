import { Car } from "@/types/car";
import Image from "next/image";
import Link from "next/link";
import css from "./Card.module.css";

type CardProps = {
  car: Car;
};

export default function Card({ car }: CardProps) {
  const parts = car.address.split(",").map((p) => p.trim());

  const city = parts[1];
  const country = parts[2];
  return (
    <li className={css.cardLi}>
      <Image
        className={css.img}
        src={car.img}
        alt={car.model}
        width={276}
        height={268}
      />
      <div className={css.carTitle}>
        <p>
          {car.brand} <span className={css.mark}>{car.model}</span>, {car.year}
        </p>
        <p>${car.rentalPrice}</p>
      </div>
      <div>
        <div className={css.descriptionWrapper}>
          <p className={css.description}>
            {city} | {country} | {car.rentalCompany}
            <br />
            {car.type} | {car.mileage} km
          </p>
        </div>
        <div className={css.buttonWrapper}>
          <Link className={css.cardButton} href={`/catalog/${car.id}`}>
            Read more
          </Link>
        </div>
      </div>
    </li>
  );
}
