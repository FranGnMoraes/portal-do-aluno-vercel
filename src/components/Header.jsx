import LogoPortal from "./LogoPortal.jsx";

export default function Header({ tema }) {
  return (
    <header className="topo">
      <h1><LogoPortal tema={tema} /></h1>
      <p>Suas redações</p>
    </header>
  );
}
