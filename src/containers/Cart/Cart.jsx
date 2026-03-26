import * as S from './StyleCart.js'

// Context = useCart
import { useCart } from '../../hooks/CartContext.jsx';

// Utils
import { formatPrice } from '../../utils/FormatedPrice/formatedPrice.jsx';

// Components
import Header from '../../components/Header/Header.jsx';

// Images
import logo from "/Logo.png";

function Cart() {
  const {
    cartProducts,
    putProductsInCart,
    deleteProduct,
    clearCart,
    increaseProduct,
    decreaseProduct
  } = useCart()

  return (
    <>
      <Header />
      <S.TitlePage>
        Checkout - Pedido
      </S.TitlePage>

      {/*Container PAI  */}
      <S.Container>
        {/* Container de pedidos */}
        <S.LeftContainer>
          <S.Table>
            <S.Thead>
              <tr>
                <th>Itens</th>
                <th>Preço</th>
                <th>Quantidade</th>
                <th>Total</th>
              </tr>
            </S.Thead>

            <S.TBody>
              {cartProducts.map((prd) => (
                <tr key={prd.id}>
                  <S.TD>{prd.name}</S.TD>
                  <S.TD>{formatPrice(prd.price)}</S.TD>
                  <S.TD>{prd.quantity}</S.TD>
                  <S.TD>{formatPrice(prd.price * prd.quantity)}</S.TD>
                </tr>
              ))}
            </S.TBody>
          </S.Table>

        </S.LeftContainer>
        {/* Container do resumo do pedido */}
        <S.RightContainer>
          b
        </S.RightContainer>
      </S.Container>
    </>
  )
}


export default Cart;