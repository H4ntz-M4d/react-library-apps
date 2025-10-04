import { useState } from "react";
import { updateBuku } from "../../services/api";

const useUpdateBook = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const editBook = async (data) => {
    try {
      setLoading(true);
      await updateBuku(data);
    } catch (err) {
      setError(err);
      console.error("Error update data:", err);
    } finally {
      setLoading(false);
    }
  };

  return { editBook, loading, error };
};

export default useUpdateBook
