import styled from "styled-components"

export const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 60px auto;
  padding: 0 20px;

  .carousel-item {
    padding: 0 10px;
  }

button {
  background: linear-gradient(135deg, #9e44f1, #7b2cbf);
  color: #fff;

  border: none;
  border-radius: 8px;

  padding: 10px 18px;

  font-size: 14px;
  font-weight: 600;

  cursor: pointer;

  transition: all 0.25s ease;

  box-shadow: 0 6px 15px rgba(0,0,0,0.2);
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.3);
}

button:active {
  transform: scale(0.96);
}
`

export const Title = styled.h2`
  text-align: center;
  font-size: 34px;
  margin-bottom: 40px;
  color: #9e44f1;
  font-weight: 700;
`

export const Card = styled.div`
  position: relative;

  height: 220px;
  border-radius: 14px;

  background-image: url('${props => props.imageURL}');
  background-size: cover;
  background-position: center;

  display: flex;
  align-items: flex-end;

  padding: 20px;

  cursor: pointer;
  overflow: hidden;

  transition: transform 0.35s ease, box-shadow 0.35s ease;

  box-shadow: 0 10px 25px rgba(0,0,0,0.25);

  &:hover {
    transform: translateY(-6px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0,0,0,0.35);
  }

  &:hover::before {
    transform: scale(1.1);
  }
`

export const CardOverlay = styled.div`
  position: absolute;
  inset: 0;

  background: linear-gradient(
    to top,
    rgba(0,0,0,0.7),
    rgba(0,0,0,0.2),
    transparent
  );
`

export const CardTitle = styled.p`
  position: relative;
  z-index: 2;

  font-size: 20px;
  font-weight: 600;
  color: #fff;

  text-shadow: 0 2px 6px rgba(0,0,0,0.6);
`

export const Loading = styled.div`
  text-align: center;
  margin: 60px;
  font-size: 18px;
`