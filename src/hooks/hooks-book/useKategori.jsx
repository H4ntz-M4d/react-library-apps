import { getKategori } from "../../services/api";
import { useState, useEffect } from "react";

export const useCategorys = () => {
  const [kategori, setKategori] = useState([]);

  const fetchKategori = async () => {
    try {
      const res = await getKategori();
      setKategori(res.data);
    } catch (error) {
      console.log("error" + error);
    }
  };

  useEffect(() => {
    fetchKategori();
  }, []);

  return { kategori, setKategori, fetchKategori };
};
