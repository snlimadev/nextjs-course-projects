import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 500px;
`;

export const Header = styled.header`
  width: 100%;
  height: 70px;
  background-color: brown;
  align-items: center;
  justify-content: center;
  display: flex;

  span {
    font-size: 45px;
    color: white;
  }
`;

export const BemVindo = styled.h1`
  font-size: ${props => `${props.tamanho}px`};
  color: ${props => props.cor};
`;