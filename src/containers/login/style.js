import styled from "styled-components";
// ###### Import IMAGES #########
import bg from '/bg.png'


// ################# DIV MAIN #################
export const Main = styled.div`
display: flex;
justify-content: center;
align-items: center;
background-color: #010102;
height: 100vh;
`;

// ################# 2° CONTAINER (DIV) #################
export const Container = styled.div`
width: 100%;
height: 100%;
display: flex;
`;

// ################# DIV LEFT #################
export const LeftContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 65%;
    height: 100%;
    background-image: url(${bg});
    background-size: cover;
    background-position: center;
    box-shadow: inset -1px 0px 0px 20px;
`;

// ################# DIV RIGHT #################
export const RightContainer = styled.div`
    width: 35%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
`;

// ################# DIV TITLE #################
export const DivTitle = styled.div`

position: relative;
top: -30px;
`;

export const Title = styled.h1`
text-align: center;
color: white;

span {
  color: #8b32a0;
}
`;

// ################# IMG LOGO #################
export const Img = styled.img`
width: 55%;
`;

// ################# DIV FORMULARIO #################
export const DivForm = styled.div`
display: flex;
flex-direction: column;
align-items: center;
gap: 15px;

p{
  color: #fff;
  margin-top: 20px;
  text-align: center;
  font-size: 14px;
}

a{
  color: #9747FF;
  font-weight: bold;
  text-decoration: none;
}
`;

export const Erros = styled.h3`
font-size: 15px;
font-weight: 400;
color: red;
`;

// ################# LABEL #################
export const Label = styled.span`
color: ${({ $active }) =>
    $active ? '#98ffbb' : 'white'};
font-weight: bolder;
width: 66%;
`;

// ################# INPUT #################
export const Input = styled.input`
width: 67%;
height: 60px;
padding: 10px;
padding-right: 45px;
background-color: #333;
color: white;
font-size: 17px;
border: none;
border-radius: 7px;
`;

export const InputWrapper = styled.div`
position: relative;
width: 67%;
display: flex;
align-items: center;
`;
// ################# BUTTONS #################

export const ButtonPassword = styled.button`
    position: absolute;
    right: 10px;
    top: 50%;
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

// ################# DIV GIF #################
export const DivGif = styled.div`
    display: flex;
    justify-content: center;
    position: relative;
    top: -30px;
`;

// ################# GIF #################
export const Gif = styled.img`

width: 40%;
`;

