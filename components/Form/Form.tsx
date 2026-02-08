"use client";

import { useRouter } from "next/navigation";
import css from './Form.module.css'

export default function Form() {
    const router = useRouter()
    const handleSubmit = () => {
        router.push('/catalog')
    } 
  return (
    <div className={css.formContainer}>
      <h2 className={css.titleForm}>Book yor car now</h2>
      <p className={css.descriptionForm}>Stay connected! we are always ready to help you.</p>
      <form action={handleSubmit} className={css.form}>
        <input type="text" placeholder="Name*" required className={css.input}></input>
        <input type="email" placeholder="Email*" required className={css.input}></input>
        <input type="date" required className={css.input}></input>
        <textarea placeholder="Comment"  className={css.textarea}></textarea>
        <button type="submit" className={css.formButton}>Send</button>
      </form>
    </div>
  );
}
