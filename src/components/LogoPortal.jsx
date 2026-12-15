import logoFundoClaro from "../assets/logo-portal-fundo-claro.png";
import logoFundoEscuro from "../assets/logo-portal-fundo-escuro.png";

export default function LogoPortal({ tema }) {
  const logo = tema === "escuro" ? logoFundoEscuro : logoFundoClaro;
  return <img className="logo-portal" src={logo} alt="Portal do Aluno" />;
}
