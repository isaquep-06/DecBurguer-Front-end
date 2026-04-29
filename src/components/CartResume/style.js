import styled from "styled-components";

export const Container = styled.div`
    background: #fff;
    box-shadow: 0px 0px 6px 3px #fc5c5c1c;
    position: relative;

    .div-itens {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    div {
      padding: 5px;
    }

    .div-total {
      display: flex;
      justify-content: space-between;

      position: absolute;
      bottom: 5px;
      width: 100%;
    }

    span {
      display: flex;
      justify-content: space-between;
    }
`;

export const Header = styled.header`
    font-weight: bold;
    text-align: center;

    color: #fff;
    background-color: #333;
    border-radius: 20px 20px 0px 0px;

    padding: 16px;
    min-width: 360px;
    max-width: 450px;
`;