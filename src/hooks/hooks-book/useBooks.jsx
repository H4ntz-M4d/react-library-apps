import { getBuku } from "../../services/api";
import { useState, useEffect } from "react";

export const useBooks = () => {
  const [buku, setBuku] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalData: 0,
    limit: 5,
  });

  const fetchBook = async (page = 1, limit = pagination.limit) => {
    try {
      const res = await getBuku(page, limit);
      setBuku(res.data);
      setPagination(res.pagination);
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    fetchBook();
  }, []);

  return { buku, pagination, setPagination, fetchBook };
};
