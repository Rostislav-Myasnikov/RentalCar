"use client";

import Form from "@/components/Form/Form";
import { CarById } from "@/types/car";
import Image from "next/image";
import css from "./CarByIdPage.module.css";

type Prop = {
  car: CarById;
};

export default function Page({ car }: Prop) {
  const parts = car.address.split(",").map((p) => p.trim());

  const city = parts[1];
  const country = parts[2];
  return (
    <div className={css.pageContainer}>
      <div className={css.imgForm}>
        <Image src={car.img} alt={car.brand} width={640} height={512}  className={css.mainPicture}/>
        <Form />
      </div>
      <div className={css.infoContainer}>
        <p className={css.carTitile}>
          {car.brand} {car.model}, {car.year}
          <span className={css.id}>id:{car.id}</span>
        </p>
        <div className={css.carDescription}>
          <Image src={"/locate.svg"} alt="locate" width={16} height={16} />
          <p>
            {city},{country}
          </p>
          <p>Miliage:{car.mileage} km</p>
        </div>
        <p className={css.price}>${car.rentalPrice}</p>
        <p>{car.description}</p>
        <div className={css.settingsContainer}>
          <div>
            <h2 className={css.titleSetting}>Rental Conditions:</h2>
            <ul className={css.list}>
              {car.rentalConditions.map((car, index) => (
                <li key={index}>
                  <Image
                    src={"/check.svg"}
                    alt="checked"
                    width={16}
                    height={16}
                  />
                  {car}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Car Specifications:</h2>
            <ul className={css.list}>
              <li>
                <Image
                  src={"/calendar.svg"}
                  alt="calendar"
                  width={16}
                  height={16}
                />
                <p>Year: {car.year}</p>
              </li>
              <li>
                <Image src={"/car.svg"} alt="car" width={16} height={16} />
                <p>Type: {car.type}</p>
              </li>
              <li>
                <Image
                  src={"/fuelPump.svg"}
                  alt="fuelPump"
                  width={16}
                  height={16}
                />
                <p>Fuel Consumption: {car.fuelConsumption}</p>
              </li>
              <li>
                <Image src={"/gear.svg"} alt="gear" width={16} height={16} />
                <p>Engine Size: {car.engineSize}</p>
              </li>
            </ul>
          </div>
          <div>
            <h2>Accessories and functionalities:</h2>
            <ul className={css.list}>
              {car.accessories.map((car, index) => (
                <li key={index}>
                  <Image
                    src={"/check.svg"}
                    alt="checked"
                    width={16}
                    height={16}
                  />
                  <p>{car}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
