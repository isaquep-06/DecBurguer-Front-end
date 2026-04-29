import { useState } from "react";
import * as S from "./style";

// Router
import { useNavigate } from "react-router-dom";

// Context
import { useUser } from "../../hooks/UserContext";

// Images
import logo from "/Logo.png";
import user from "/usuario.png";
import pedidos from "/pedido-online.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const { logout, userInfo } = useUser();

  const name = userInfo?.name || "Usuário";

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <S.HeaderContainer>
      <S.Content>
        {/* MENU DESKTOP */}
        <S.Menu>
          <S.NavItem to="/" end>Home</S.NavItem>
          <S.NavItem to="/menu">Cardápio</S.NavItem>
          <S.NavItem to="/contato">Contato</S.NavItem>
        </S.Menu>

        {/* RIGHT */}
        <S.Right>

          <S.UserArea>
            <S.Icon src={user} alt="Usuário" />
            <div>
              <span>Olá, {name}</span>
              <small onClick={handleLogout}>Sair</small>
            </div>
          </S.UserArea>

          <S.Orders onClick={() => navigate("/pedidos")}>
            <S.Icon src={pedidos} alt="Pedidos" />
            Pedidos
          </S.Orders>

          {/* BOTÃO MOBILE */}
          <S.MenuButton onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </S.MenuButton>
        </S.Right>
      </S.Content>

      {/* MENU MOBILE */}
      {menuOpen && (
        <S.MobileMenu>
          <S.NavItem to="/" onClick={() => setMenuOpen(false)}>Home</S.NavItem>
          <S.NavItem to="/menu" onClick={() => setMenuOpen(false)}>Cardápio</S.NavItem>
          <S.NavItem to="/contato" onClick={() => setMenuOpen(false)}>Contato</S.NavItem>
          <S.NavItem to="/pedidos" onClick={() => setMenuOpen(false)}>Pedidos</S.NavItem>
        </S.MobileMenu>
      )}
    </S.HeaderContainer>
  );
}

export default Header;
