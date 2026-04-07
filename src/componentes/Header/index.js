import Logo from '../logo'
import OpcoesHeader from '../OpcoesHeader'
import IconesHeader from '../iconesHeader'
import styled from 'styled-components'

const HeaderContainer = styled.header`
  background-color: #000000;
  justify-content: center;
  display: flex;

`

function Header(){
    return(
         <HeaderContainer>
            <Logo />
            <OpcoesHeader />
            <IconesHeader />
        </HeaderContainer>
    )
};

export default Header;