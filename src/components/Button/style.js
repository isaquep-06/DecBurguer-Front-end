import styled from "styled-components";

export const ContainerButton = styled.button`
  width: 100%;
  height: 45px;

  margin-top: 12px;

  border-radius: 10px;
  border: none;

  background: linear-gradient(135deg, #ff7a00, #ff9f43);
  color: #fff;

  font-size: 16px;
  font-weight: 600;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  cursor: pointer;

  transition: all 0.2s ease;

  &:hover {
    filter: brightness(1.1);
    transform: translateY(-2px);
  }

  &:active {
    transform: scale(0.97);
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
  }

  img {
    width: 20px;
  }
`;