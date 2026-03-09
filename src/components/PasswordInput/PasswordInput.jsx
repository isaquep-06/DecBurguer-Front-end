import { useState } from "react"
import * as S from "./style"

import olhoAberto from "/olho.png"
import olhoFechado from "/fechar-o-olho.png"

function PasswordInput({ value, onChange }) {

  const [showPassword, setShowPassword] = useState(false)

  function togglePassword() {
    setShowPassword(prev => !prev)
  }

  return (
    <S.InputWrapper>

      <S.Label $active={value.length > 0}>
        Senha
      </S.Label>

      <S.Input
        type={showPassword ? "text" : "password"}
        placeholder="******"
        value={value}
        onChange={onChange}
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