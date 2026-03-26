import styled from "styled-components";
import bg from "/bg3.png";

/* CONTAINER PRINCIPAL */

export const DivMain = styled.div`
  width: 100%;
  min-height: 100vh;

  background-image: url(${bg});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
`;

/* HERO */

export const Hero = styled.div`
  position: relative;
  width: 100%;
  min-height: 90vh;

  display: flex;
  align-items: center;
  justify-content: center;
`;

/* IMAGEM */

export const ImgBg = styled.img`
  position: absolute;
  inset: 0;

  width: 100%;
  height: 100%;
  object-fit: cover;
`;

/* OVERLAY */

export const Overlay = styled.div`
  position: absolute;
  inset: 0;

  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.7) 0%,
    rgba(0, 0, 0, 0.5) 50%,
    rgba(0, 0, 0, 0.8) 100%
  );

  z-index: 1;
`;

/* TEXTO HERO */

export const TitleHome = styled.h1`
  font-family: "Trade Winds", system-ui;

  position: relative;
  z-index: 2;

  font-size: clamp(32px, 5vw, 64px);
  max-width: 600px;
  padding: 0 16px;

  text-align: center;
  line-height: 1.2;
  color: white;

  span {
    font-family: "Nosifer", sans-serif;
    font-style: italic;
    color: #f8b31f;
  }
`;

/* SEÇÃO */

export const Section = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: auto;
`;

/* TÍTULO */

export const Title = styled.h1`
  text-align: center;
  font-size: 32px;
  position: relative;

  color: ${({ Offers }) => (Offers ? "#9e44f1" : "#f8b31f")};

  margin: 70px 0 110px;

  &::after {
    content: "";
    width: 60px;
    height: 4px;

    background: ${({ Offers }) => (Offers ? "#9e44f1" : "#f8b31f")};

    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: -12px;

    border-radius: 10px;
  }
`;

/* CARROSSEL */

export const Carroseis = styled.div`
  padding-bottom: 40px;

  .react-multi-carousel-item {
    flex: 1 1 auto;
    position: relative !important;
    width: 360px !important;
  }
`;

/* FOOTER */

export const Footer = styled.footer`
  padding: 30px 20px;
  margin-top: 120px;

  background: linear-gradient(135deg, #813fbf, #5a2c85);

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;

  p {
    color: rgba(255, 255, 255, 0.85);
    font-weight: 300;
    font-size: 14px;
    text-align: center;
  }

  strong {
    color: #f8b31f;
  }
`;