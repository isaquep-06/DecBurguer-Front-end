import styled from "styled-components";

// ################# INPUT #################

export const InputWrapper = styled.div`
position: relative;
width: 67%;
display: flex;
flex-direction: column;
`;

export const Label = styled.label`
color: ${({ $active }) => ($active ? "#98ffbb" : "white")};
font-weight: bolder;
margin-bottom: 5px;
`;

export const Input = styled.input`
width: 100%;
height: 60px;
padding: 10px;
padding-right: 45px;
background-color: #333;
color: white;
font-size: 17px;
border: none;
border-radius: 7px;
`;

// ################# BUTTON #################

export const ButtonPassword = styled.button`
position: absolute;
right: 10px;
top: 55px;
transform: translateY(-50%);
background: none;
border: none;
cursor: pointer;

img{
  width: 30px;
  opacity: 0.7;
  transition: 0.2s;
}

&:hover img{
  opacity: 1;
}
`;