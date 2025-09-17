'use client';
import s from './Rodape.module.css';
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Rodape(){
  const whatsappLink =
    'https://wa.me/5551993724928?text=Ol%C3%A1%20Pet%20Joy!%20Quero%20um%20or%C3%A7amento.';

  const year = new Date().getFullYear();

  return (
    <footer id="contato" className={s.footer}>
      <div className={`container ${s.inner}`}>

        {/* linha 1 — marca + CTA */}
        <div className={s.brandRow}>
          <span className={s.logo} aria-label="Pet Joy">
            <i>🐾</i> <strong>Pet Joy</strong>
          </span>

          <a className={s.btn} href={whatsappLink} target="_blank" rel="noopener">
            Chamar no WhatsApp
          </a>
        </div>

        {/* linha 2 — grid infos */}
        <div className={s.grid}>
          <address className={s.card}>
            <h4>Endereço</h4>
            <p>Rua Alegre, 123 – Viamão/RS</p>
          </address>

          <div className={s.card}>
            <h4>Contato</h4>
            <p>Tel: (51) 99999-9999</p>
            <p>E-mail: contato@petjoy.com.br</p>
          </div>

            {/* linha 3 — Links */}
            <nav className={`${s.card} ${s.social}`} aria-label="Redes sociais">
            <h4>Siga a Pet Joy</h4>
            <ul className={s.socialList}>
                <li>
                <a
                    className={s.iconBtn}
                    href="https://www.instagram.com/jader.alves.7330/"  /* troque pelo seu */
                    target="_blank" rel="noopener" aria-label="Instagram"
                >
                    <FaInstagram />
                </a>
                </li>
                <li>
                <a
                    className={s.iconBtn}
                    href="https://www.facebook.com/jader.alves.7330"
                    target="_blank" rel="noopener" aria-label="Facebook"
                >
                    <FaFacebook />
                </a>
                </li>
                <li>
                <a
                    className={s.iconBtn}
                    href="https://ajsite.com.br/"
                    target="_blank" rel="noopener" aria-label="Twitter/X"
                >
                    <FaTwitter />
                </a>
                </li>
            </ul>
            </nav>
        </div>

        {/* linha 4 — legal */}
        <div className={s.legal}>
          <small>© {year} Pet Joy. Todos os direitos reservados.</small>
        </div>
      </div>
    </footer>
  );
}
