import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate, useLocation } from 'react-router-dom'
import { api } from "../../services/api"
import * as S from "./style"
import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css"


export function CarroselCategories() {

  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    async function loadData() {
      try {
        const res = await api.get("/categories")
        const { data } = res

        const formattedCategories = data.categories.map(category => ({
          id: category.id,
          name: category.name,
          path: category.path,
          url: category.url
        }))

        setCategories(formattedCategories)

      } catch (error) {
        console.error("Erro ao carregar categorias", error)
        setLoading(true)
      }
    }

    loadData()
  }, [])

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1
    }
  }

  if (loading) {
    return <S.Loading>Carregando informações...</S.Loading>
  }

  console.log(location.search)
  return (
    <S.Container>


      <Carousel
        responsive={responsive}
        infinite
        autoPlay
        autoPlaySpeed={4000}
        keyBoardControl
        showDots={false}
        itemClass="carousel-item"
        containerClass="carousel-container"
        removeArrowOnDeviceType={["tablet", "mobile"]}
      >

        {categories.map(category => (
          <S.Card
            key={category.id}
            imageURL={category.url}
            onClick={() => {
              navigate({
                pathname: '/menu',
                search: `?categoria=${category.id}`
              })
            }}
          >

            <S.CardOverlay />
            <S.CardTitle>{category.name}</S.CardTitle>
          </S.Card>
        ))}

      </Carousel>

    </S.Container>
  )

}