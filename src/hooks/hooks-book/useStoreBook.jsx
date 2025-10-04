import { useState } from "react";
import { addBuku } from "../../services/api";

const useStoreBook = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createBook = async (data) => {
    try {
      setLoading(true);
      await addBuku(data);
    } catch (err) {
      setError(err);
      console.error("Error store book:", err);
    } finally {
      setLoading(false);
    }
  };

  return { createBook, error, loading };
};

export default useStoreBook
