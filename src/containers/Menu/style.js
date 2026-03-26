import styled from "styled-components"

export const Container = styled.div`
  padding: 40px 80px;
`

export const Title = styled.h1`
  text-align: center;
  font-size: 36px;
  margin-bottom: 40px;
  color: #9e44f1;
`

export const Categories = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;

  margin-bottom: 50px;
`

export const CategoryButton = styled.button`

  background: ${({ active }) =>
    active ? "#9e44f1" : "#f1f1f1"};

  color: ${({ active }) =>
    active ? "#fff" : "#333"};

  border: none;

  padding: 10px 20px;

  border-radius: 20px;

  cursor: pointer;

  font-weight: bold;

  transition: 0.3s;

  &:hover {
    background: #9e44f1;
    color: white;
  }

`

export const ProductsGrid = styled.div`

  display: grid;

  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));

  gap: 40px;

  justify-items: center;

`

export const OptionsCategorys = styled.ul`
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 0;
  margin: 40px 0;
  list-style: none;
  flex-wrap: wrap;
`;

export const LiOptionsCategory = styled.li`
  background-color: ${({ $isCategoryActive }) =>
    $isCategoryActive ? "#9e44f1"
      : "#cacaca83"
  };
  color: ${({ $isCategoryActive }) =>
    $isCategoryActive ? "white"
      : "#33333370"
  };

  font-size: 17px;
  font-weight: bold;

  border-radius: 5px;
  border-bottom: ${({ $isCategoryActive }) =>
    $isCategoryActive && '2px solid #655ce4'
  };
  padding: 10px;

  cursor: pointer;
  transition: all .4s ease-in;

  &:hover {
    transform: scale(1.06);
  }

`

export const DivPaiProducts = styled.div`
    display: grid;
    grid-template-columns: repeat(3, .2fr);
    justify-items: center;
    justify-content: center;
`;