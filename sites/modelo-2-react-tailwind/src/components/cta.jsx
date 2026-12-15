import { cta } from "../assets";
import styles from "../styles";
import { brand } from "../constants";
import { Button } from ".";

const cta_ = () => (
  <section id="contact" className="relative mt-20 overflow-hidden">
    <img src={cta} alt="" className="absolute inset-0 w-full h-full object-cover z-[-10]" />
    <div className="absolute inset-0 bg-[#2F5130]/80 z-[-5]" />
    <div className={`${styles.container} py-20 text-center text-primary font-poppins`}>
      <h2 className="text-[40px] font-extrabold">Venha almoçar com a gente</h2>
      <p className="text-[22px] font-semibold mt-4">Segunda a sábado, das 11h30 às 15h</p>
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <Button title="@cantinadabea" href={brand.insta} px="px-[40px]" />
        <Button title={`Ligar ${brand.phone}`} href={`tel:${brand.tel}`} px="px-[40px]" />
      </div>
    </div>
  </section>
);
export default cta_;
