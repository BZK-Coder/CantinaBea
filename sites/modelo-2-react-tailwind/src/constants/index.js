import { saladas, quentes, sucos, pratos, cantinho1, cantinho2, cantinho3, bea } from "../assets";

export const brand = { name: "Cantina da Bea", insta: "https://www.instagram.com/cantinadabea", phone: "99143-0148", tel: "991430148" };

export const navLinks = [
  { id: "home", title: "Início" },
  { id: "menu", title: "Buffet" },
  { id: "cantinho", title: "Cantinho" },
  { id: "about", title: "A Bea" },
  { id: "contact", title: "Contato" },
];

export const categories = [
  { id: "saladas", title: "Saladas", num: "Frescas e coloridas", image: saladas },
  { id: "quentes", title: "Pratos quentes", num: "Feitos na hora", image: quentes },
  { id: "pratos", title: "Proteínas", num: "Veg, vegano e saudável", image: pratos },
  { id: "sucos", title: "Sucos naturais", num: "Direto do cardápio", image: sucos },
];

export const places = [
  { id: "salao", title: "Salão aconchegante", text: "Mesas de madeira, cestos e toalhas coloridas.", image: cantinho1 },
  { id: "jardim", title: "Nossa florestinha", text: "Plantas, flores e sombra para almoçar com calma.", image: cantinho2 },
  { id: "entrada", title: "Venha chegando", text: "Uma casa laranja, com árvore e banco na porta.", image: cantinho3 },
];

export const team = [{ id: "bea", title: "Bea", num: "Cantina da Bea", image: bea }];
