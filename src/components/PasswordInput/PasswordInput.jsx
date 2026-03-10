import { useState } from "react"
import * as S from "./style"

import olhoAberto from "/olho.png"
import olhoFechado from "/fechar-o-olho.png"

function PasswordInput({ register, name, watch }) {

  const [showPassword, setShowPassword] = useState(false)

  const passwordValue = watch(name) || ""

  function togglePassword() {
    setShowPassword(prev => !prev)
  }

  return (
    <S.InputWrapper>

      <S.Label $active={passwordValue.length > 0}>
        Senha
      </S.Label>

      <S.Input
        type={showPassword ? "text" : "password"}
        placeholder="******"
        {...register(name)}
      />

      <S.ButtonPassword
        type="button"
        onClick={togglePassword}
      >
        <img
          src={showPassword ? olhoAberto : olhoFechado}
          alt="Mostrar ou esconder senha"
        />
      </S.ButtonPassword>

    </S.InputWrapper>
  )
}

export default PasswordInput