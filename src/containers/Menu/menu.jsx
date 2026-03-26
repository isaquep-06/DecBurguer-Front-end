import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { api } from "../../services/api";
import Header from "../../components/Header/Header";
import { CardProducts } from "../../components/CardProducts/CardProducts";
import * as S from './style'

export function Menu() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const { search } = useLocation()

  const queryParams = new URLSearchParams(search)

  const categoryID = Number(queryParams.get('categoria') || 0)

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await api.get('/categories')
        const { categories } = res.data

        const formattedCategories = categories.map(category => ({
          id: category.id,
          name: category.name,
          path: category.path,
          url: category.url
        }))

        setCategories(formattedCategories)
      } catch (error) {
        console.error("Erro ao carregar categorias", error)
      }
    }

    const loadProducts = async () => {
      try {
        setLoading(true)

        const res = await api.get('/products')
        const { products } = res.data

        const formattedProducts = products.map(product => ({
          id: product.id,
          name: product.name,
          offer: product.offer,
          path: product.path,
          price: product.price,
          url: product.url,
          category: product.category.name,
          categoryId: product.category.id
        }))

        setProducts(formattedProducts)

      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    loadCategories()
    loadProducts()
  }, [])

  const list =
    categoryID === 0
      ? products
      : products.filter(p => p.categoryId === categoryID)

  return (
    <>
      <Header />

      <S.OptionsCategorys>
        <S.LiOptionsCategory
          $isCategoryActive={categoryID === 0}
          onClick={() =>
            navigate({
              pathname: '/menu',
              search: `?categoria=0`
            })
          }
        >
          Todas
        </S.LiOptionsCategory>

        {categories.map(c => (
          <S.LiOptionsCategory
            key={c.id}
            $isCategoryActive={categoryID === c.id}
            onClick={() =>
              navigate({
                pathname: '/menu',
                search: `?categoria=${c.id}`
              })
            }
          >
            {c.name}
          </S.LiOptionsCategory>
        ))}
      </S.OptionsCategorys>

      <S.DivPaiProducts>
        <CardProducts products={list} />
      </S.DivPaiProducts>
    </>
  )
}