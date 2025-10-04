import { getBuku } from "../../services/api";
import { useState, useEffect } from "react";

export const useBooks = () => {
  const [buku, setBuku] = useState([]);

  const fetchBook = async () => {
    try {
      const res = await getBuku();
      setBuku(res.data);
    } catch (error) {
      console.log("error" + error);
    }
  };

  useEffect(() => {
    fetchBook();
  }, []);

  return { buku, setBuku, fetchBook };
};
