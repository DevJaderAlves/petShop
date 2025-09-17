import estilos from "./Apresentacao.module.css";

export default function Apresentacao() {
  return (
    <header className={estilos.containerMaximo}>
      <div className={estilos.largura}>
        <div className={estilos.containerGrid}>
          <div>
            <span className={estilos.badge}>amor & cuidado</span>

            <h1 className={estilos.containerTitulo}>
              Tudo o que seu pet precisa, <span>num só lugar!</span>
            </h1>

            <p className={estilos.containerSubtitulo}>
              Banho, tosa, vacinação, alimentação premium e acessórios —
              atendimento carinhoso para cães e gatos na sua região.
            </p>

            <div className={estilos.containerButton}>
              <a
                className="btncontato"
                href="https://wa.me/5551993724928?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento."
                target="_blank"
                rel="noopener noreferrer"
              >
                Pedir orçamento
              </a>
            </div>
          </div>

              <div className={estilos.containerCard}>
                <div className={estilos.cardMedia}>
                  <svg viewBox="0 0 300 200" aria-hidden>
                    <defs>
                      <linearGradient id="g" x1="0" x2="1">
                        <stop offset="0" stopColor="#a78bfa" stopOpacity=".2" />
                        <stop offset="1" stopColor="#22d3ee" stopOpacity=".2" />
                      </linearGradient>
                    </defs>
                    <rect x="0" y="0" width="300" height="200" fill="url(#g)" />
                    <g transform="translate(30,25)">
                      <circle cx="60" cy="80" r="42" fill="#fde68a" />
                      <circle cx="62" cy="68" r="8" fill="#0f172a" />
                      <rect x="150" y="40" width="95" height="65" rx="10" fill="#c7d2fe" />
                      <rect x="160" y="55" width="55" height="10" rx="5" fill="#0f172a" />
                      <rect x="160" y="72" width="70" height="8" rx="4" fill="#334155" />
                      <rect x="160" y="88" width="60" height="8" rx="4" fill="#64748b" />
                    </g>
                  </svg>
                </div>
              </div>
        </div>
      </div>
    </header>
  );
}
