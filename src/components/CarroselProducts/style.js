import styled from "styled-components";

export const Title = styled.h1`
  text-align: center;
  color: ${({ Offers }) => (Offers ? "#f8b31f" : "#9e44f1")};
  font-size: 32px;
  position: relative;

  margin-bottom: 90px;
  margin-top: 70px;

  &::after {
    content: "";
    width: 60px;
    height: 4px;
    background: ${({ Offers }) => (Offers ? "#f8b31f" : "#9e44f1")};

    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: -10px;

    border-radius: 10px;
  }
`;

export const DivItem = styled.div`
    width: 260px;
    height: 230px;

    background: #f5f5f5;
    box-shadow: 0 6px 14px #0000004f;
    border-radius: 20px;

    padding: 20px;
    margin-top: 60px;

    display: flex;
    flex-direction: column;
    justify-content: flex-end;

    position: relative;


  strong {
    color: #ff7a00;
    font-size: 18px;
    margin-bottom: 6px;
  }

  p {
    font-size: 16px;
    font-weight: bold;
    color: #000;
  }
`;

export const ImgItem = styled.img`
  width: 150px;
  position: absolute;
  top: -55px;
  left: 50%;
  transform: translateX(-50%);
`;

export const ImgOffer = styled.img`
  position: absolute;
  top: -15px;
  left: -10px;

  width: 50px;
`;

export const ImgFavorito = styled.img`
  position: absolute;
  top: 15px;
  right: 10px;

  width: 20px;

  cursor: pointer;

`;

export const Button = styled.button` 
  margin-top: 12px;
  background: #9b59b6;
  border: none;
  height: 40px;
  border-radius: 8px;
  color: white;
  font-size: 18px;
  cursor: pointer;
  width: 100%;

  img {
    width: 30px;
  }
`;

// LOADING
export const PaiLoading = styled.div`
width: 100%;
text-align: center;
`


export const LoadingSpinner = styled.span`
  width: 48px;
  height: 48px;
  border: 5px solid #795ef1;
  border-bottom-color: transparent;
  border-radius: 50%;
  display: inline-block;
  box-sizing: border-box;

  animation: spinner-rotation 1s linear infinite;

  @keyframes spinner-rotation {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;