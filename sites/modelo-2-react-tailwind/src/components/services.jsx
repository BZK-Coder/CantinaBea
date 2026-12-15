import styles from "../styles";

const items = [
  { icon: "🥗", t: "Vegetariano, vegano e saudável", p: "Todas as tribos são bem-vindas, com opções para cada jeito de comer." },
  { icon: "🍲", t: "Comida caseira", p: "Almoço e marmitex com aquele gostinho de aconchego de casa de vó." },
  { icon: "🕥", t: "Segunda a sábado", p: "Funcionamos das 11h30 às 15h. Venha almoçar com a gente." },
];

const services = () => (
  <section className={`${styles.container} bg-yellow mt-16`}>
    <div className={`${styles.flexCenter} flex-col justify-between py-10 md:flex-row font-poppins text-center text-primary`}>
      {items.map((i, k) => (
        <div key={i.t} className={`flex flex-col justify-center items-center ${k ? "mt-10 md:mt-0" : ""}`}>
          <div className="w-32 h-32 rounded-full bg-primary flex items-center justify-center text-[56px]">{i.icon}</div>
          <h2 className="text-[20px] font-extrabold mt-5 max-w-[260px]">{i.t}</h2>
          <p className="font-semibold w-[80%] mt-3">{i.p}</p>
        </div>
      ))}
    </div>
  </section>
);
export default services;
