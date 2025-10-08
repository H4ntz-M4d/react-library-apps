import { createContext, useContext } from "react";
import { useCategory } from "../hooks/hooks-category/useCategory";

const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const kategori = useCategory();
  return (
    <CategoryContext.Provider value={kategori}>
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategoryContext = () => useContext(CategoryContext);
