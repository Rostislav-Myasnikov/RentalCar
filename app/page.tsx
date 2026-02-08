'use client'

import css from '@/app/page.module.css'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()
  const handleClick = () => {router.push('/catalog')}

  return <main className={css.hero}>
    <h1 className={css.title}>Find your perfect rental car</h1>
    <p className={css.description}>Reliable and budget-friendly rentals for any journey</p>
    <button className={css.button} onClick={handleClick}>View Catalog</button>
  </main>
}