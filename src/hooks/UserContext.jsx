import { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext({});

export const UserProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState({
    id: 1,
    name: 'Isaque'
  });

  // Guardar dados do User
  const putUserData = (userInfo) => {
    setUserInfo(userInfo)

    localStorage.setItem(
      'devburguer:userData', // Key
      JSON.stringify(userInfo) // Value
    )
  }

  // Função para logout do User
  const logout = () => {
    localStorage.removeItem('devburguer:userData')
  }

  useEffect(() => {
    const userInfoLocalStorage = localStorage.getItem('devburguer:userData')

    if (userInfoLocalStorage) {
      setUserInfo(JSON.parse(userInfoLocalStorage))
    }
  }, []);

  return <UserContext.Provider value={{
    userInfo,
    putUserData,
    logout
  }}>{children}</UserContext.Provider>
};

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error("Use um context valído!")
  }

  return context;
}