import { createContext, useContext, useState, useEffect } from 'react'
import { toast } from 'react-toastify'

const CartContext = createContext({})

export const CartProvider = ({ children }) => {

  // 🔹 Inicializa já pegando do localStorage
  const [cartProducts, setCartProducts] = useState(() => {
    const storedCart = localStorage.getItem('devburguer:cartInfo')
    return storedCart ? JSON.parse(storedCart) : []
  })

  // 🔹 Adicionar produto ao carrinho
  const putProductsInCart = (product) => {
    const cartIndex = cartProducts.findIndex((prd) => prd.id === product.id)

    if (cartIndex >= 0) {
      const newCart = cartProducts.map((prd, index) => {
        if (index === cartIndex) {
          return { ...prd, quantity: prd.quantity + 1 }
        }
        return prd
      })

      toast.success("Produto adicionado ao carrinho!")
      setCartProducts(newCart)
    } else {
      const newProduct = { ...product, quantity: 1 }

      setCartProducts(prev => [...prev, newProduct])
    }
  }

  // 🔹 Remover produto
  const deleteProduct = (ProductId) => {
    const newCart = cartProducts.filter((prd) => prd.id !== ProductId)
    setCartProducts(newCart)
  }

  // 🔹 Limpar carrinho
  const clearCart = () => {
    setCartProducts([])
  }

  // 🔹 Aumentar quantidade
  const increaseProduct = (ProductId) => {
    const newCart = cartProducts.map((prd) =>
      prd.id === ProductId
        ? { ...prd, quantity: prd.quantity + 1 }
        : prd
    )

    setCartProducts(newCart)
  }

  // 🔹 Diminuir quantidade
  const decreaseProduct = (ProductId) => {
    const cartIndex = cartProducts.findIndex((prd) => prd.id === ProductId)

    if (cartIndex < 0) return

    if (cartProducts[cartIndex].quantity > 1) {
      const newCart = cartProducts.map((prd) =>
        prd.id === ProductId
          ? { ...prd, quantity: prd.quantity - 1 }
          : prd
      )

      setCartProducts(newCart)
    } else {
      deleteProduct(ProductId)
    }
  }

  // 🔹 Sincroniza com localStorage automaticamente
  useEffect(() => {
    localStorage.setItem('devburguer:cartInfo', JSON.stringify(cartProducts))
  }, [cartProducts])

  return (
    <CartContext.Provider value={{
      cartProducts,
      putProductsInCart,
      deleteProduct,
      clearCart,
      increaseProduct,
      decreaseProduct
    }}>
      {children}
    </CartContext.Provider>
  )
}

// 🔹 Hook personalizado
export const useCart = () => {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error("Use um context válido!")
  }

  return context
}