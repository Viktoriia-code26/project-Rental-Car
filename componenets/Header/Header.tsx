"use client";
import css from "./Header.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();

  return (
    <header className={css.header}>
      <div className={css.container}>
        <Link href="/" className={css.logoLink} aria-label="Home">
    <svg className={css.logoIcon} width="104" height="16">
            <use href="/RenntalCar.svg" />
          </svg>
</Link>
        <nav>
          <ul className={css.navigation}>
            <li>
              <Link
                href="/"
                className={`${css.navLink} ${
                  pathname === "/" ? css.active : ""
                }`}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/catalog"
                className={`${css.navLink} ${
                  pathname === "/catalog" ? css.active : ""
                }`}
              >
                Catalog
              </Link>
            </li>
               <li>
                 <Link href="/favorites">Favorites</Link>
               </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;