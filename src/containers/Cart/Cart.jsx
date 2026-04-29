// Importando CartItens para exibir os itens do carrinho
import { CartItens } from "../../components/CartItens";

// Importando styles
import { Container } from './StyleCart'

import Header from "../../components/Header/Header";

import { CartResume } from "../../components/CartResume";

function Cart() {
  return (
    <>
      <Header />
      <Container>
        <CartItens />
        <CartResume />
      </Container>
    </>
  )
}

export default Cart;