import styled from "styled-components";

const Input = styled.input`
    background: transparent;
    border: 1px solid #FFF;
    padding: 15px 20px;
    border-radius: 50px;
    width: 300px;
    color: #FFF;
    font-size: 16px;
    margin-bottom: 10px;
    outline: none;

    &::placeholder{
        color: #FFF;
        opacity: 0.7;
    }

    &:focus{
        border: 1px solid #FFD700;
    }
`

export default Input;