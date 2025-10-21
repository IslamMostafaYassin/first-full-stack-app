import { createContext, useState } from "react";

const GlobalContext = createContext();

function GlobalContextProvider({ children }) {
  const [color, setColor] = useState("primary");
  const value = { color, setColor };
  return (
    <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>
  );
}

export { GlobalContext };
export default GlobalContextProvider;
