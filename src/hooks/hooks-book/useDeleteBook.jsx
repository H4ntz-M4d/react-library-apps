import { useState } from "react";
import { deleteBuku } from "../../services/api";

const useDeleteBook = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const deleteBookData = async (id_buku) => {
    try {
      setLoading(true);
      const response = await deleteBuku(id_buku);
      return response;
    } catch (err) {
      setError(err);
      console.error("Error delete data:", err);
    } finally {
      setLoading(false);
    }
  };

  return { deleteBookData, loading, error };
};

export default useDeleteBook;
