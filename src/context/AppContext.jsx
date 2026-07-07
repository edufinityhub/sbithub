import { createContext, useContext } from 'react';

export const AppContext = createContext();

export const useAppContext = () => {
  return useContext(AppContext);
};

const contextValue = { AppContext, useAppContext };
export default contextValue;
