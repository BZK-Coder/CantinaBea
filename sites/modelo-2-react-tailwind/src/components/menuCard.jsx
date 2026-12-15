import styles from "../styles";

const menuCard = ({ image, title, num }) => (
  <div className={`${styles.flexCenter} flex-col font-poppins md:me-8 mb-6`}>
    <img src={image} alt={title} className="rounded-[2rem] w-[260px] h-[300px] object-cover shadow-lg" />
    <div className="text-center">
      <h2 className="text-[24px] font-extrabold mt-5 text-secondary">{title}</h2>
      <p className="text-[17px] font-semibold">{num}</p>
    </div>
  </div>
);
export default menuCard;
