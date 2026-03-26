import styled from "styled-components";
import { NavLink } from "react-router-dom";

/* HEADER */

export const HeaderContainer = styled.header`
  width: 100%;
  background: #1a1a1a;

  position: sticky;
  top: 0;
  z-index: 999;

  border-bottom: 1px solid rgba(255,255,255,0.05);
`;

/* CONTENT */

export const Content = styled.div`
  max-width: 1200px;
  height: 60px;
  margin: auto;

  display: flex;
  align-items: center;
  justify-content: space-between;
`;



/* MENU DESKTOP */

export const Menu = styled.nav`
  display: flex;
  gap: 30px;

  @media (max-width: 768px) {
    display: none;
  }
`;

/* LINK */

export const NavItem = styled(NavLink)`
  position: relative;

  text-decoration: none;
  color: #ccc;
  font-size: 15px;
  font-weight: 500;

  transition: 0.3s;

  &:hover {
    color: #f8b31f;
  }

  &.active {
    color: #f8b31f;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -6px;
    left: 0;

    width: 0%;
    height: 2px;
    background: #f8b31f;

    transition: 0.3s;
  }

  &:hover::after,
  &.active::after {
    width: 100%;
  }
`;

/* RIGHT */

export const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 90px;
`;

/* USER */

export const UserArea = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  span {
    color: #fff;
    font-size: 14px;
  }

  small {
    color: #ff4d4d;
    cursor: pointer;
    font-size: 12px;

    &:hover {
      text-decoration: underline;
    }
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

/* ICON */

export const Icon = styled.img`
  width: 22px;
`;

/* PEDIDOS */

export const Orders = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;

  background: transparent;
  border: none;
  cursor: pointer;

  color: white;
  font-size: 14px;

  transition: 0.3s;

  &:hover {
    color: #f8b31f;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

/* BOTÃO MOBILE */

export const MenuButton = styled.button`
  display: none;

  background: none;
  border: none;
  color: white;
  font-size: 22px;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

/* MENU MOBILE */

export const MobileMenu = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;

    background: #1a1a1a;
    padding: 20px;
    gap: 15px;

    border-top: 1px solid rgba(255,255,255,0.05);
  }
`;