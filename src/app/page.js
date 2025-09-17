import Topo from "./componentes/Topo/Topo";
import Apresentacao from "./componentes/Apresentacao/Apresentacao";
import Servicos from "./componentes/Servicos/Servicos";
import Depoimento from "./componentes/Depoimento/Depoimento";
import Rodape from "./componentes/Rodape/Rodape";


export default function Home() {
  return (
    <>
      <Topo />
      <Apresentacao />
      <Servicos />
      <Depoimento/>
      <Rodape/>
    </>
  );
}

