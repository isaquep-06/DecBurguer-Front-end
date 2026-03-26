import { useEffect, useState } from "react";
import { api } from "../../services/api"
import * as S from './style'
import Carousel from "react-multi-carousel";
// ----------------- UTILS -------------------
import { formatPrice } from "../../utils/FormatedPrice/formatedPrice";

// ---------------------- IMAGES --------------------
import imgOffer from '/super-oferta.png'
import imgFavorito from '/favorito.png'
import imgFavoritoClicked from '/favoritoClick.png'
import imgCestaDeCompra from '/cesta-de-compras.png'
import { toast } from "react-toastify";
import { Button } from "../Button";

export function CarroselProducts({ isOffer, title }) {
  const [products, setProducts] = useState([])
  const [offers, setOffers] = useState([])
  const [loading, setLoading] = useState(false)

  const [favorite, setFavorite] = useState(null)
  useEffect(() => {
    async function LoadData() {
      try {
        const res = await api.get('/products')
        const { products } = res.data
        console.log(products)

        const formattedProducts = products.map(product => ({
          id: product.id,
          name: product.name,
          offer: product.offer,
          path: product.path,
          price: product.price,
          url: product.url,
          category: product.category.name
        }))
        setProducts(formattedProducts)

        const OfferProducts = formattedProducts.filter(product => product.offer)
        setOffers(OfferProducts)
      } catch (error) {
        console.error(error)
        setLoading(true)
      }

    }

    LoadData()
  }, []);


  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4
    },
    tablet: {
      breakpoint: { max: 1024, min: 600 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 600, min: 0 },
      items: 1
    }
  }

  function onClickFavorite(id) {
    setFavorite((prev) => (prev === id ? null : id));
  }

  const list = isOffer ? offers : products

  useEffect(() => {
    let toastId;

    if (loading) {
      toastId = toast.loading('Carregando informações...');
    }

    if (!loading && toastId) {
      toast.dismiss(toastId);
    }
  }, [loading]);

  if (loading) {
    return <S.PaiLoading>
      <S.LoadingSpinner></S.LoadingSpinner>
    </S.PaiLoading>
  }
  return (
    <>
      <S.Title Offers={true}>{title}</S.Title>

      <Carousel
        responsive={responsive}
        infinite

        keyBoardControl
        showDots={false}
        itemClass="carousel-item"
        containerClass="carousel-container"
        removeArrowOnDeviceType={["tablet", "mobile"]}
      >
        {
          list.map((product) => (
            <S.DivItem key={product.id}>
              <S.ImgOffer src={product.offer ? imgOffer : ''} />
              <S.ImgFavorito
                onClick={() => onClickFavorite(product.id)}
                src={
                  favorite === product.id
                    ? imgFavoritoClicked
                    : imgFavorito} />

              <strong>{product.name}</strong>
              <S.ImgItem src={product.url} alt={product.name} />
              <p>{formatPrice(product.price)}</p>
              <div>
                <Button>
                  <img src={imgCestaDeCompra} />
                </Button>
              </div>
            </S.DivItem>
          ))
        }
      </Carousel>

    </>
  )
}


