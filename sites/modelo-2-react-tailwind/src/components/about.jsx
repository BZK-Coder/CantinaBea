import styles from "../styles";
import { bea2 } from "../assets";

const about = () => (
  <section id="about" className={`${styles.container} mt-20`}>
    <div className={`${styles.flexCenter} flex-col md:flex-row gap-10 font-poppins`}>
      <img src={bea2} alt="Bea sentada no banco da Cantina da Bea" className="rounded-[2rem] w-[300px] md:w-[380px] shadow-xl" />
      <div className="text-center md:text-start max-w-[560px]">
        <h3 className="text-[20px] text-yellow font-bold">CONHEÇA A BEA</h3>
        <h2 className="text-[40px] font-extrabold text-secondary leading-tight">Em nossa cozinha não existem cozinheiras</h2>
        <hr className="bg-yellow h-[5px] w-[20%] my-5 mx-auto md:mx-0 border-0" />
        <p className="text-[22px] font-semibold">Há pessoas que amam cozinhar.</p>
        <p className="text-[18px] mt-4">A Cantina da Bea nasceu do prazer de cozinhar e receber. Aqui a comida é saudável, feita com carinho, e todas as tribos são bem-vindas.</p>
      </div>
    </div>
  </section>
);
export default about;
