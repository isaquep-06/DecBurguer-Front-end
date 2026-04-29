// React hooks
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

// Formatar preço -> Hook
import { formatPrice } from '../../utils/FormatedPrice/formatedPrice'

// importando api 
import { api } from '../../services/api'

import { Container, Header } from './style'

// Importando useCart -> CartProducts = Produtos do usuario
import { useCart } from '../../hooks/CartContext'
import { Button } from '../Button'

export function CartResume() {
  const [finalPrice, setFinalPrice] = useState(0)
  const [taxa, SetTaxa] = useState(5)

  const { cartProducts, clearCart } = useCart()

  // Calcular valor final dos items toda vez que o cartProducts atualizar!
  useEffect(() => {
    const products = cartProducts.reduce((acc, current) => {
      return current.price * current.quantity + acc
    }, 0)

    setFinalPrice(products)
  }, [cartProducts]);

  // Submitt para a rota -> de pedidos
  const SubmitOrder = async () => {
    const products = cartProducts.map(product => {
      return {
        id: product.id,
        quantity: product.quantity
      }
    })

    try {
      const res = await api.post('/orders', {
        products
      })

      console.log(res)
    } catch (err) {

    }
  }


  return (
    <div>
      <Container>
        <Header>Resumo do pedido</Header>

        <div className='div-itens'>
          {cartProducts?.length ? (
            <span><p>Itens</p><b>{formatPrice(finalPrice)}</b></span>
          ) : (
            <div>Sem pedidos</div>
          )}
        </div>

        <div className='div-total'>
          <b>Total</b>
          <b>R$ 120,90</b>
        </div>
      </Container>

      <Button onClick={SubmitOrder}>Confirmar</Button>
    </div>
  )
}