import PropTypes from "prop-types";
import * as S from './style'
import { useCart } from "../../hooks/CartContext";

export function Button({ children, variant, product }) {
  const { putProductsInCart } = useCart()
  return (
    <S.ContainerButton onClick={() => putProductsInCart(product)}>
      {children}
    </S.ContainerButton>
  )
}

Button.prototype = {
  children: PropTypes.string,
  variant: PropTypes.string,
  product: PropTypes.object
}