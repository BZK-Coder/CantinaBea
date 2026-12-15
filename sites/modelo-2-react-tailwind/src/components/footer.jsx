import styles from "../styles";
import { brand, navLinks } from "../constants";

const footer = () => (
  <footer className={`${styles.container} py-12 font-poppins`}>
    <div className={`${styles.flexStart} md:flex-row flex-col w-full gap-10`}>
      <div className="flex-1">
        <h2 className="font-script text-[30px] text-yellow">Cantina da Bea</h2>
        <p className={`${styles.paragraph} mt-4 max-w-[420px]`}>Comida saudável, vegetariana, vegana e com proteína. Buffet livre de segunda a sábado, das 11h30 às 15h.</p>
      </div>
      <div>
        <h4 className="font-extrabold text-[20px] text-secondary">NAVEGUE</h4>
        <ul className="list-none mt-4">
          {navLinks.map((n) => (<li key={n.id} className="mb-2 hover:text-yellow"><a href={`#${n.id}`}>{n.title}</a></li>))}
        </ul>
      </div>
      <div>
        <h4 className="font-extrabold text-[20px] text-secondary">CONTATO</h4>
        <ul className="list-none mt-4">
          <li className="mb-2"><a href={`tel:${brand.tel}`}>{brand.phone}</a></li>
          <li className="mb-2"><a href={brand.insta} target="_blank" rel="noopener">@cantinadabea</a></li>
        </ul>
      </div>
    </div>
    <div className="flex justify-center text-center flex-col md:flex-row md:justify-between mt-10 font-bold text-gray-500">
      <h2>&copy; Cantina da Bea</h2>
      <h2>Base: React Fast Food (Aking16, MIT)</h2>
    </div>
  </footer>
);
export default footer;
