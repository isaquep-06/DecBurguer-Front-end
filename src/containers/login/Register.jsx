// ####### React Hooks #######
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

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
import { api } from "../../services/api";

function Register() {
  const schema = yup.object().shape({

    name: yup
      .string()
      .min(3, "Minimo 3 caracteres")
      .required("Nome é obrigatório"),

    email: yup
      .string()
      .required("E-mail é orbigatório")
      .email("E-mail invalido"),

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

  // Função para confirmação dos dados
  async function onSubmit(d) {

    try {

      const response = await api.post('/users', {
        name: d.name,
        email: d.email,
        password: d.password
      })

      if (response.status === 201 || response.status === 200) {
        toast.success("Conta criada com sucesso!", { autoClose: 4000 })
      }

    } catch (error) {

      if (error.response?.status === 409) {
        toast.error("Conta já cadastrada! Faça login para continuar", { autoClose: 4000 })
        return
      }

      toast.error("😭 Algo deu errado! Tente novamente mais tarde", { autoClose: 4000 })

    }

  }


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

          <S.DivForm
            as='form'
            onSubmit={handleSubmit((d) => onSubmit(d))} >

            {/* Campo Nome (Novo) */}
            <S.Label>Nome Completo</S.Label>
            <S.Input
              type="text"
              placeholder="Seu nome"
              {...register('name')}
            />
            <S.Erros>{errors?.name?.message}</S.Erros>

            {/* Campo E-mail */}
            <S.Label>E-mail</S.Label>
            <S.Input
              type="email"
              placeholder="E-mail"
              {...register('email')}
            />
            <S.Erros>{errors?.email?.message}</S.Erros>
            {/* Campo Senha */}
            <PasswordInput
              register={register}
              name='password'
              watch={watch}
            />
            <S.Erros>{errors?.password?.message}</S.Erros>
            <div style={{ width: '66%' }}>

              <Button type="submit">Confirmar cadastro</Button>
            </div>

            {/* Link para voltar ao Login*/}
            <p><Link to="/login" >Faça login</Link></p>

          </S.DivForm>
        </S.RightContainer>
      </S.Container>
    </S.Main>
  )
}

export default Register;