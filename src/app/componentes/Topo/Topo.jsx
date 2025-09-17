'use client';
import estilos from "./Topo.module.css";
import { MdPets, MdMenu, MdClose } from "react-icons/md";
import { useState } from "react";

export default function Topo() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <main className="container-principal">
      <section className={estilos.containerTopo}>
        <div className={estilos.containerLogo}>
          <MdPets className={estilos.logo} />
          <h1>Pet Joy</h1>
        </div>

        <button
          className={estilos.menuBar}
          aria-label="Abrir/fechar menu"
          onClick={() => setMenuAberto((v) => !v)}
        >
          {menuAberto ? <MdClose /> : <MdMenu />}
        </button>

        <div
          className={`${estilos.containerLinks} ${
            menuAberto ? estilos.linksAberto : ""
          }`}
        >
          <a href="#servicos">Serviços</a>
          <a href="#depoimentos">Depoimentos</a>
          <a href="#contato" className="btncontato">Agendar</a>
        </div>
      </section>
    </main>
  );
}

