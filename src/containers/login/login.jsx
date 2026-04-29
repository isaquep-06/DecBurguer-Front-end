// ####### React Hooks #######
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// ############## SERVICE #################
import { api } from "../../services/api";

// ########## COMPONENT ###########
import PasswordInput from "../../components/PasswordInput/PasswordInput";
import { Button } from "../../components/Button";

// ########## HOOkS PERSONALIZADOS ###########
import { usePageTitle } from "../../hooks/usePageTitle";
import { useUser } from "../../hooks/UserContext";

// ####### Style #######
import * as S from './style'

// ####### Images #######
import logo from '/Logo.png'
import mascote from '/MascoteGif.gif'
import olhoAberto from '/olho.png'
import olhoFechado from '/fechar-o-olho.png'

function Login() {

  const { putUserData } = useUser()
  // Declaração do useNavigate
  const navigate = useNavigate()

  // Validação dos dados
  const schema = yup.object({
    email: yup
      .string()
      .required("Email é obrigatório")
      .email("Digite um email válido"),

    password: yup
      .string()
      .required("Senha é obrigatória")
      .min(6, "Senha precisa ter no mínimo 6 caracteres"),
  }).required();


  // Use form (React hook)
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
  });

  async function onSubmit(d) {
    try {

      const res = await api.post('/session', {
        email: d.email,
        password: d.password
      })

      const { data } = res;
      putUserData(data)


      toast.success('Seja bem vindo(a)', {
        autoClose: 3000,
      })


      setTimeout(() => {
        navigate('/')
      }, 3000);

    } catch (err) {
      console.log(err)
      toast.error('E-mail ou senha incorretos!')
    }
  }

  // Monitoramento do dado recebido.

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

          <S.DivForm
            as="form"
            onSubmit={handleSubmit((d) => onSubmit(d))} >
            <S.Label>E-mail</S.Label>
            <S.Input
              type="text"
              placeholder="E-mail"
              {...register('email')}
            />
            <S.Erros>{errors?.email?.message}</S.Erros>
            <PasswordInput
              register={register}
              name="password"
              watch={watch}
            />
            <S.Erros>{errors?.password?.message}</S.Erros>
            <div style={{ width: '66%' }}>
              <Button variant='primary' type="submit">Entrar</Button>
            </div>
            {/* Link para Registro */}
            <p>
              Não tem uma conta? {''}
              <Link to="/registro">Cadastre-se</Link>
            </p>

          </S.DivForm>
        </S.RightContainer>
      </S.Container>
    </S.Main>
  )
}

export default Login;