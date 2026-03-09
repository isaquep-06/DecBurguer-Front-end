import styled from "styled-components";

export const ContainerButton = styled.button`
    padding: 13px 130px;
    margin-top: 20px;

    border-radius: 3px;
    border: none;

    background-color: #d362f0;
    color: black;

    font-size: 20px;
    font-weight: 600;
    transition: all .3s ease-in;
    &:hover {
      transform: translateY(-4px);
    }
`;