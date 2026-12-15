import { createContext, useContext } from "react";

export const CmsBootstrapContext = createContext({
  navigation: null,
  footer: null,
  settings: null,
});

export function useCmsBootstrap() {
  return useContext(CmsBootstrapContext);
}
