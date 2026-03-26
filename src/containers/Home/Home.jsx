// -------------------- HOOKS ----------------------------
import { usePageTitle } from '../../hooks/usePageTitle'

// -------------------- STYLES ---------------------------
import * as S from './style'

// -------------------- COMPONENTS ------------------------
import Header from '../../components/Header/Header'
import { CarroselCategories } from '../../components/CarroselCategories/CarroselCategories'
import { CarroselProducts } from '../../components/CarroselProducts/CarroselProducsts'

// -------------------- IMAGES ---------------------------
import BgHome from '../../assets/FundoHome.jpg'

function Home() {
  usePageTitle("Home | DevBurguer")

  return (
    <>
      <Header />

      <S.DivMain>
        {/* HERO */}
        <S.Hero>
          <S.ImgBg src={BgHome} alt="Imagem de fundo hamburguer" />

          <S.Overlay />

          <S.TitleHome>
            Onde os pedidos ganham <span>sabor!</span>
          </S.TitleHome>
        </S.Hero>

        {/* CONTEÚDO */}
        <S.Carroseis>
          <S.Title Offers>Categorias</S.Title>

          <S.Section>
            <CarroselCategories />
          </S.Section>

          <CarroselProducts
            title="Ofertas do dia!"
            isOffer={true}
          />
        </S.Carroseis>

        {/* FOOTER */}
        <S.Footer>
          <p>
            <strong>DevBurguer</strong> — Transformando código em pedidos perfeitos 🍔💻
          </p>
          <p>© 2026 — Desenvolvido por Isaque</p>
        </S.Footer>
      </S.DivMain>
    </>
  )
}

export default Home