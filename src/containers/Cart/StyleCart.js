import styled from "styled-components";
// IMAGES
import FundoContainer from '/bg10.webp'

export const TitlePage = styled.h1`
text-align: center;
margin: 20px 0;
position: relative;

&::after{
    content: '';
    width: 121px;
    height: 2px;
    background-color: #221133;

    margin-top: 20px;
    bottom: -12px;
    right: 48%;
    position: absolute;
    border-radius: 50px;
}
`;

// CONTAINERS

export const Container = styled.div`
width: 100%;
display: flex;
min-height: calc(100vh - 140px);

`;

export const LeftContainer = styled.div`
flex: 3;
`;

export const RightContainer = styled.div`
flex: 2;
`;

// TABLE DE PRODUTOS
export const Table = styled.table`
width: 100%;
`;

export const Thead = styled.thead`
position: relative;
color: white;

&::after {
  content: '';
  padding: 10px;
  width: 95%;
  border-radius: 15px;
  background-color: #1b1b1b;
  position: absolute;
  top: 0px;
  z-index: -10;
}
`;

export const TBody = styled.tbody`


`;

export const TD = styled.td`

`;