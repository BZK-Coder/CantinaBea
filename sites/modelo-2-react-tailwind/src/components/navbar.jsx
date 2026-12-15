import { useState } from "react";
import { navLinks, brand } from "../constants";
import { hero } from "../assets";
import { Button } from ".";
import styles from "../styles";

const navbar = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <div id="home" className="relative overflow-hidden">
      <img src={hero} alt="" className="absolute inset-0 w-full h-full object-cover z-[-10]" />
      <nav className={`w-full relative flex flex-row justify-between items-center font-poppins pt-[2rem] uppercase ${styles.container}`}>
        <h1 className="text-primary font-script text-[30px] normal-case">Cantina da <span className="text-[#F4A6C0]">Bea</span></h1>
        <ul className="md:flex flex-row list-none text-primary items-center font-bold hidden">
          {navLinks.map((nav) => (
            <li key={nav.id} className="me-10 cursor-pointer hover:text-yellow">
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
          <Button title="Ligar" href={`tel:${brand.tel}`} px="px-[40px]" />
        </ul>
        <div className="md:hidden flex justify-end items-center">
          <button aria-label="menu" className="text-primary text-[30px]" onClick={() => setToggle(!toggle)}>{toggle ? "✕" : "☰"}</button>
          <div className={`${!toggle ? "hidden" : "flex"} bg-primary absolute top-20 right-0 mt-2 p-6 min-w-full rounded-xl z-10`}>
            <ul className={`list-none flex ${styles.flexCenter} flex-1 flex-col uppercase font-poppins font-bold`}>
              {navLinks.map((nav) => (
                <li key={nav.id} className="cursor-pointer text-[16px] text-secondary mb-4" onClick={() => setToggle(false)}>
                  <a href={`#${nav.id}`}>{nav.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
      <section className={`font-poppins text-primary pb-16 md:pb-28 ${styles.container}`}>
        <p className="font-bold text-[19px] mt-[2rem] sm:mt-[4rem] md:text-[30px]">Buffet livre por apenas R$ 33,00</p>
        <h2 className="font-extrabold text-[32px] mt-2 md:mt-5 md:text-[56px] leading-tight max-w-[800px]">COMIDA SAUDÁVEL COM GOSTINHO DE CASA DE VÓ</h2>
        <div className="flex flex-row items-center mt-8 md:mt-10">
          <div className={`relative shrink-0 w-[6.5rem] h-[6.5rem] bg-yellow rounded-full ${styles.flexCenter} text-center p-3 shadow-xl text-[15px] font-extrabold leading-tight xl:text-[32px] xl:w-[12rem] xl:h-[12rem] md:w-[8rem] md:h-[8rem] md:text-[20px]`}>
            Seg a Sáb 11h30 às 15h
          </div>
          <p className="font-semibold text-[17px] ms-5 md:text-[25px] md:w-[45%] xl:text-[36px]">
            Saladas, pratos quentes e proteínas. Todas as tribos são bem-vindas!
          </p>
        </div>
        <Button title="VER O BUFFET" href="#menu" mt="mt-8" px="px-[50px]" />
      </section>
    </div>
  );
};
export default navbar;
