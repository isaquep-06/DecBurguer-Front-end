// ####### React Hooks #######
import { useState } from "react";
import { Link } from "react-router-dom"; // Importe o Link

// ########## COMPONENT ###########
import PasswordInput from "../../components/PasswordInput/PasswordInput";
import { Button } from "../../components/Button";
// ########## HOOkS ###########
import { usePageTitle } from "../../hooks/usePageTitle";
// ####### Style #######
import * as S from './style'

// ####### Images #######
import logo from '/Logo.png'
import mascote from '/MascoteGif.gif'
import olhoAberto from '/olho.png'
import olhoFechado from '/fechar-o-olho.png'

function Login() {
  const [vEmail, setVEmail] = useState("")
  const [vPassword, setVPassword] = useState("")

  function onInputValue(v) {

  }

  function onShowPassword() {
    setShowPassword(prev =>
      !prev
    )
  }

  usePageTitle("Login | DevBurguer")

  return (
    <S.Main>
      <S.Container>
        {/* Parte essquerda*/}
        <S.LeftContainer>
          <S.Img src={logo} />
        </S.LeftContainer>

        {/* Parte direita*/}
        <S.RightContainer>
          <S.DivGif>
            <S.Gif src={mascote} />
          </S.DivGif>

          <S.DivTitle>
            <S.Title>
              Bem-vindo ao <span>DevBurguer!</span>
            </ S.Title>
            < S.Title>
              Faça <span>login</span> para continuar.
            </S.Title>
          </S.DivTitle>

          <S.DivForm>
            <S.Label
              active={vEmail.length > 0}
            >E-mail</S.Label>
            <S.Input
              type="text"
              placeholder="E-mail"
              value={vEmail}
              onChange={(e) => setVEmail(e.target.value)}
            />

            <PasswordInput
              value={vPassword}
              onChange={(e) => setVPassword(e.target.value)}
            />

            <Button>Entrar</Button>
            {/* Link para Registro */}
            <p>
              Não tem uma conta? {''}
              <Link
                to="/register"
                style={{ color: '#9747FF', fontWeight: 'bold', textDecoration: 'none' }}
              >
                Cadastre-se
              </Link>
            </p>

          </S.DivForm>
        </S.RightContainer>
      </S.Container>
    </S.Main>
  )
}

export default Login;