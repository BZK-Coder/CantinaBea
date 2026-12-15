import styles from "../styles";
import MenuCard from "./menuCard";
import { categories } from "../constants";

const menu = () => (
  <section id="menu" className={`${styles.container} ${styles.flexCenter} flex-col mt-16`}>
    <p className={`${styles.paragraph} text-yellow font-bold`}>BUFFET LIVRE · ALL YOU CAN EAT</p>
    <h2 className={`${styles.heading2} font-extrabold text-center`}>Tudo no seu prato</h2>
    <p className="font-poppins text-[20px] text-center mt-2 max-w-[640px]">Opções vegetarianas, veganas e proteína saudável, com almoço e marmitex de comida caseira.</p>
    <div className={`${styles.flexCenter} flex-wrap mt-10`}>
      {categories.map((c) => (<MenuCard key={c.id} {...c} />))}
    </div>
  </section>
);
export default menu;
