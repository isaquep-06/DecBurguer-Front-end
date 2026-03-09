// ####### React Hooks #######
import { useState } from "react";
import { Link } from "react-router-dom";

// ####### Style #######
import * as S from './style' // Reaproveitando os mesmos estilos

// ########## COMPONENT ##########
import { Button } from "../../components/Button";

// ####### HOOKS ########
import { usePageTitle } from "../../hooks/usePageTitle";

// ####### Images #######
import logo from '/Logo.png'
import mascote from '/MascoteGif.gif'
import olhoAberto from '/olho.png'
import olhoFechado from '/fechar-o-olho.png'
import PasswordInput from "../../components/PasswordInput/PasswordInput";

function Register() {

  const [vName, setVName] = useState("")
  const [vEmail, setVEmail] = useState("")
  const [vPassword, setVPassword] = useState("")

  usePageTitle('Cadastro | DevBurguer')
  return (
    <S.Main>
      <S.Container>
        {/* Parte esquerda: Mantemos o Logo gigante para consistência */}
        <S.LeftContainer>
          <S.Img src={logo} />
        </S.LeftContainer>

        {/* Parte direita */}
        <S.RightContainer>
          <S.DivGif>
            <S.Gif src={mascote} />
          </S.DivGif>

          <S.DivTitle>
            <S.Title>
              Crie sua conta no <span>DevBurguer!</span>
            </S.Title>
            <S.Title>
              Faça seu <span>cadastro</span> para começar.
            </S.Title>
          </S.DivTitle>

          <S.DivForm>
            {/* Campo Nome (Novo) */}
            <S.Label active={vName.length > 0}>Nome Completo</S.Label>
            <S.Input
              type="text"
              placeholder="Seu nome"
              value={vName}
              onChange={(e) => setVName(e.target.value)}
            />

            {/* Campo E-mail */}
            <S.Label active={vEmail.length > 0}>E-mail</S.Label>
            <S.Input
              type="email"
              placeholder="E-mail"
              value={vEmail}
              onChange={(e) => setVEmail(e.target.value)}
            />

            {/* Campo Senha */}
            <PasswordInput
              value={vPassword}
              onChange={(e) => setVPassword(e.target.value)}
            />

            <Button>Confirmar cadastro</Button>

            {/* Link para voltar ao Login (Opcional, mas recomendado) */}
            <p style={{ color: '#fff', marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
              Já tem uma conta? {''}
              <Link to="/" style={{ color: '#9747FF', textDecoration: 'none', fontWeight: 'bold' }}>
                Faça login
              </Link>
            </p>

          </S.DivForm>
        </S.RightContainer>
      </S.Container>
    </S.Main>
  )
}

export default Register;