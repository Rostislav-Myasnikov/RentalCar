"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import css from "./Form.module.css";

export default function Form() {
  const router = useRouter();
  const [date, setDate] = useState<Date | null>(null);

  const handleSubmit = () => {
    // тут date уже доступна
    router.push("/catalog");
  };

  return (
    <div className={css.formContainer}>
      <h2 className={css.titleForm}>Book your car now</h2>
      <p className={css.descriptionForm}>
        Stay connected! we are always ready to help you.
      </p>

      <form action={handleSubmit} className={css.form}>
        <input
          type="text"
          placeholder="Name*"
          required
          className={css.input}
        />

        <input
          type="email"
          placeholder="Email*"
          required
          className={css.input}
        />

        {/* ✅ react-datepicker */}
        <DatePicker
          selected={date}
          onChange={(date: Date | null) => setDate(date)}
          placeholderText="Booking date*"
          className={css.input}
          dateFormat="dd.MM.yyyy"
          required
        />

        <textarea
          placeholder="Comment"
          className={css.textarea}
        />

        <button type="submit" className={css.formButton}>
          Send
        </button>
      </form>
    </div>
  );
}
