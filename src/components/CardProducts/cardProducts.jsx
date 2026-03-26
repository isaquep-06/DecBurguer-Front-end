import { useState, useEffect } from "react";
import { api } from "../../services/api";

// ---------- STYLES ------------
import * as S from './style'

// ---------- UTILS -------------
import { formatPrice } from "../../utils/FormatedPrice/formatedPrice"

// ---------------------- IMAGES --------------------
import imgOffer from '/super-oferta.png'
import imgFavorito from '/favorito.png'
import imgFavoritoClicked from '/favoritoClick.png'
import imgCestaDeCompra from '/cesta-de-compras.png'
import { Button } from "../Button";

export function CardProducts({ products }) {
  const [favorite, setFavorite] = useState(null)

  function onClickFavorite(id) {
    setFavorite(prev => prev === id ? null : id)
  }
  return (
    <>
      {products.map((product) => (
        <S.DivItem key={product.id}>

          {product.offer && (
            <S.ImgOffer src={imgOffer} />
          )}

          <S.ImgFavorito
            onClick={() => onClickFavorite(product.id)}
            src={
              favorite === product.id
                ? imgFavoritoClicked
                : imgFavorito
            }
          />

          <strong>{product.name}</strong>

          <S.ImgItem
            src={product.url}
            alt={product.name}
          />

          <p>{formatPrice(product.price)}</p>

          <div>
            <Button product={product}>
              <img src={imgCestaDeCompra} />
            </Button>
          </div>

        </S.DivItem>
      ))}
    </>
  )
}
