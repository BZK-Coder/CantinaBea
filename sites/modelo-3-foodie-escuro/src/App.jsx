import React, { useState } from "react";
import "./index.css";
import homeImg from "./img/home.jpg";
import food1 from "./img/food1.jpg";
import food2 from "./img/food2.jpg";
import food3 from "./img/food3.jpg";
import orderImg from "./img/order.jpg";
import aboutImg from "./img/about.jpg";
import s1 from "./img/s1.jpg";
import s2 from "./img/s2.jpg";
import s3 from "./img/s3.jpg";
import avatar from "./img/avatar.jpg";
import { BsInstagram, BsTelephone, BsList } from "react-icons/bs";

const INSTA = "https://www.instagram.com/cantinadabea";
const PHONE = "99143-0148";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);
  return (
    <>
      <header>
        <a href="#home" className="logo">Cantina da <span>Bea</span></a>
        <div className={`bx bx-menu ${menuOpen ? "open" : ""}`} id="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          <BsList />
        </div>
        <ul className={`navbar ${menuOpen ? "open" : ""}`}>
          <li><a href="#home" onClick={close}>Início</a></li>
          <li><a href="#about" onClick={close}>A Bea</a></li>
          <li><a href="#menu" onClick={close}>Buffet</a></li>
          <li><a href="#order" onClick={close}>Horários</a></li>
          <li><a href="#service" onClick={close}>Nosso jeito</a></li>
          <li><a href="#contact" onClick={close}>Contato</a></li>
        </ul>
      </header>

      <section className="home" id="home">
        <div className="home-text">
          <h1>Cantina da Bea</h1>
          <h2>Comida saudável <br />com gostinho de casa de vó</h2>
          <p>Buffet livre vegetariano, vegano e com proteína saudável. Todas as tribos são bem-vindas.</p>
          <a href="#menu" className="button">Ver o buffet</a>
        </div>
        <div className="home-img"><img src={homeImg} alt="Prato colorido do buffet da Cantina da Bea" /></div>
      </section>

      <section className="menu" id="menu">
        <div className="heading">
          <span>Buffet livre · all you can eat</span>
          <h2>Saladas, pratos quentes e proteínas</h2>
        </div>
        <div className="menu-container">
          <div className="box">
            <div className="box-img"><img src={food1} alt="Prato com legumes grelhados e feijão" /></div>
            <h2>Buffet livre</h2>
            <h3>Almoço de segunda a sábado</h3>
            <span>R$ 33,00</span>
          </div>
          <div className="box">
            <div className="box-img"><img src={food2} alt="Saladas do buffet" /></div>
            <h2>Saladas e grãos</h2>
            <h3>Frescos e coloridos</h3>
            <span>incluso no buffet</span>
          </div>
          <div className="box">
            <div className="box-img"><img src={food3} alt="Suco verde natural" /></div>
            <h2>Sucos naturais</h2>
            <h3>Direto do cardápio da casa</h3>
            <span>consulte</span>
          </div>
        </div>
      </section>

      <section className="order" id="order">
        <div className="order-text">
          <h2>Bateu a fome?</h2>
          <h1>Venha almoçar!</h1>
          <p>Segunda a sábado, das 11h30 às 15h</p>
          <a href={INSTA} className="button" target="_blank" rel="noopener">Chamar no Instagram</a>
        </div>
        <div className="order-img"><img src={orderImg} alt="Bancada do buffet sob a parede laranja" /></div>
      </section>

      <section className="about" id="about">
        <div className="about-img"><img src={aboutImg} alt="Bea sentada no banco da Cantina da Bea" /></div>
        <div className="about-text">
          <span>Conheça a Bea</span>
          <h2>Em nossa cozinha não existem cozinheiras</h2>
          <p>Há pessoas que amam cozinhar. A Cantina da Bea é um almocinho vegetariano com aquele gostinho de comida caseira, no meio de uma florestinha que só cresce.</p>
          <a href="#service" className="button">Nosso jeito</a>
        </div>
      </section>

      <section className="service" id="service">
        <div className="heading">
          <span>Nosso jeito</span>
          <h2>Comida feita com carinho</h2>
        </div>
        <div className="service-container">
          <div className="s-box"><img src={s1} alt="" /><h3>Veg, vegano e saudável</h3><p>Opções vegetarianas, veganas e proteína saudável, para cada jeito de comer.</p></div>
          <div className="s-box"><img src={s2} alt="" /><h3>Pratos quentes</h3><p>Arroz, feijão e os pratos do dia, feitos na hora, no capricho de casa.</p></div>
          <div className="s-box"><img src={s3} alt="" /><h3>Nossa florestinha</h3><p>Plantas, flores e sombra para almoçar com calma e respirar fundo.</p></div>
        </div>
      </section>

      <section className="cta" id="cta">
        <h2>Todas as tribos <br />são bem-vindas</h2>
        <a href={`tel:${PHONE.replace("-", "")}`} className="button btn-ig"><BsTelephone /> {PHONE}</a>
      </section>

      <section id="contact">
        <div className="footer">
          <div className="main">
            <div className="col">
              <h4><img src={avatar} alt="" className="avatar" />Cantina da Bea</h4>
              <ul><li>Comida saudável, caseira e feita com carinho.</li></ul>
            </div>
            <div className="col">
              <h4>Navegue</h4>
              <ul>
                <li><a href="#home">Início</a></li>
                <li><a href="#menu">Buffet</a></li>
                <li><a href="#about">A Bea</a></li>
                <li><a href="#order">Horários</a></li>
              </ul>
            </div>
            <div className="col">
              <h4>Horário</h4>
              <ul><li>Segunda a sábado</li><li>11h30 às 15h</li><li>Buffet livre R$ 33,00</li></ul>
            </div>
            <div className="col">
              <h4>Contato</h4>
              <ul><li><a href={`tel:${PHONE.replace("-", "")}`}>{PHONE}</a></li></ul>
              <div className="social-icons"><a href={INSTA} target="_blank" rel="noopener" aria-label="Instagram"><BsInstagram /></a></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default App;
