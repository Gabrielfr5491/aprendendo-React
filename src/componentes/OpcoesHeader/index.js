import styled from 'styled-components';

const Opcao = styled.li`
  min-width: 120px;
  font-size: 16px;
  display: flex;
  align-items: center;
  text-align: center;
  justify-content: center;
  color: aliceblue;
  height: 100%;
  padding: 0 10px;
  cursor: pointer;
 
`
const Opcoes = styled.ul`
  display: flex;
`

const textoOpcoes =['categorias', 'favoritos', 'Minha Estante']

function OpcoesHeader(){
    return(
    <Opcoes>
        {textoOpcoes.map((texto)=>(
            <Opcao><p>{texto}</p></Opcao>
        ))}
    </Opcoes>
    )

};

export default OpcoesHeader;