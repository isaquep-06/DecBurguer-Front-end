import styled from "styled-components";


export const ImgProduct = styled.img`
width: 150px;
border-radius: 50px;

margin: 0 auto;
`;

export const ButtonGroup = styled.div`
display: flex;
align-items: center;
gap: 15px;

button {

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 13px;
  width: 20px;
  height: 20px;

  border-radius: 5px;
  border: none;

  color: aliceblue;
  background-color: #9328c4bb;

  font-weight: bold;

  transition:  all .4s;

  &:hover {
    background-color: #7708a7;
  }

}

`;

export const ProductVoid = styled.div``;


export const DeleteGroup = styled.div`
display: flex;
align-items: center;
justify-content: center;
gap: 20px;

img {
  width: 25px;
}
`;