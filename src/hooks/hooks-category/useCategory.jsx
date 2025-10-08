import { getKategori } from "../../services/api";
import { useState, useEffect } from "react";

export const useCategory = () => {
  const [kategori, setKategori] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalData: 0,
    limit: 5,
  });

  const fetchKategori = async (page = 1, limit = pagination.limit) => {
    try {
      const res = await getKategori(page, limit);
      setKategori(res.data);
      setPagination(res.pagination);
    } catch (error) {
      console.log("error" + error);
    }
  };

  useEffect(() => {
    fetchKategori();
  }, []);

  return { kategori, setKategori, fetchKategori, pagination, setPagination };
};
