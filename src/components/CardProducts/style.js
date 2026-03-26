import styled from "styled-components";

export const DivItem = styled.div`
  width: 260px;
  min-height: 260px;

  background: #ffffff;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  border-radius: 16px;

  padding: 16px;
  margin-top: 70px;

  display: flex;
  flex-direction: column;
  justify-content: flex-end;

  position: relative;
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 35px rgba(0, 0, 0, 0.12);
  }

  strong {
    color: #ff7a00;
    font-size: 16px;
    margin-bottom: 4px;
    text-align: center;
  }

  p {
    font-size: 18px;
    font-weight: bold;
    color: #2c2c2c;
    text-align: center;
    margin-bottom: 8px;
  }
`;

export const ImgItem = styled.img`
  width: 140px;

  position: absolute;
  top: -50px;
  left: 50%;
  transform: translateX(-50%);

  filter: drop-shadow(0px 6px 10px rgba(0,0,0,0.2));
`;

export const ImgOffer = styled.img`
  position: absolute;
  top: -12px;
  left: -8px;

  width: 48px;
`;

export const ImgFavorito = styled.img`
  position: absolute;
  top: 12px;
  right: 12px;

  width: 22px;
  cursor: pointer;

  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.2);
  }
`;

export const Button = styled.button` 
  margin-top: 10px;

  background: linear-gradient(135deg, #ff7a00, #ff9f43);
  border: none;

  height: 42px;
  border-radius: 10px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  cursor: pointer;
  width: 100%;

  transition: all 0.2s ease;

  &:hover {
    filter: brightness(1.1);
    transform: scale(1.02);
  }

  &:active {
    transform: scale(0.97);
  }

  img {
    width: 22px;
  }
`;