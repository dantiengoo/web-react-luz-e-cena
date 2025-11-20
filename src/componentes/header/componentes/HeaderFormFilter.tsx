import React from 'react';

import SelectorGroup from '../../selector/selectorGroup';
import SelectorOption from '../../selector/selectorOption';

import { FaLocationDot } from 'react-icons/fa6';

const cidades = [
  { id: 1, nome: "São Paulo" },
  { id: 2, nome: "Rio de Janeiro" },
  { id: 3, nome: "Belo Horizonte" },
  { id: 4, nome: "Curitiba" },
  { id: 5, nome: "Porto Alegre" },
];

const HeaderFormFilter = () => {
  return (
    <form>
      <SelectorGroup id='cidade' icon={<FaLocationDot />}>
        <SelectorOption value='' label='Escolha sua cidade . . .' />
          {cidades.map((cidades) => {
          return (
            <SelectorOption 
              key={cidades.id}
              value={cidades.nome}
              label={cidades.nome}
              />
            );
        })}
      </SelectorGroup>
    </form>
  )
}

export default HeaderFormFilter
