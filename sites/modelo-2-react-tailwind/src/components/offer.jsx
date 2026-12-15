import styles from "../styles";
import { places } from "../constants";

export const offer = () => (
  <section id="cantinho" className={`${styles.container} mt-20`}>
    <div className="font-poppins text-center">
      <p className="text-[20px] text-yellow font-bold">NOSSO CANTINHO</p>
      <h2 className="text-[40px] font-extrabold text-secondary">Almoce no meio do verde</h2>
      <p className="text-[20px] mt-3 max-w-[720px] mx-auto">Nossa florestinha só cresce e, com chuva, fica ainda mais linda. Sombra, plantas e mesas de madeira para almoçar com calma.</p>
    </div>
    <div className={`${styles.flexCenter} flex-wrap gap-8 mt-10`}>
      {places.map((p) => (
        <div key={p.id} className="font-poppins max-w-[340px] text-center">
          <img src={p.image} alt={p.title} className="rounded-[2rem] w-[340px] h-[260px] object-cover shadow-lg" />
          <h3 className="text-[24px] font-extrabold mt-4 text-secondary">{p.title}</h3>
          <p className="text-[17px] mt-1">{p.text}</p>
        </div>
      ))}
    </div>
  </section>
);
export default offer;
