import PropTypes from "prop-types";
import * as S from './style'

export function Button({ children }) {
  return (
    <S.ContainerButton>
      {children}
    </S.ContainerButton>
  )
}

Button.prototype = {
  children: PropTypes.string,
}