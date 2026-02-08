import Image from "next/image";
import Link from "next/link";
import css from "./Header.module.css"

export default function Header() {
  return (
    <header className={css.header}>
      <Link href={"/"}>
        <Image src="/logo.svg" alt="Logo" width={104} height={16} />
      </Link>
      <nav className={css.nav}>
        <Link className={css.navLink} href={"/"}>Home</Link>
        <Link className={css.navLink} href={"/catalog"}>Catalog</Link>
      </nav>
    </header>
  );
}
