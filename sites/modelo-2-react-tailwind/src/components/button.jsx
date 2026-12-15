const button = (props) => (
  <a
    href={props.href || "#"}
    target={props.href && props.href.startsWith("http") ? "_blank" : undefined}
    rel="noopener"
    className={`inline-block bg-yellow text-primary py-[15px] rounded-full font-bold font-poppins hover:bg-secondary transition ${props.mt || ""} ${props.px || ""}`}
  >
    {props.title}
  </a>
);
export default button;
