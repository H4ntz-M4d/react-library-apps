import { useState } from "react"
import { addKategori, deleteKategori, updateKategori } from "../../services/api";
import { useCategoryContext } from "../../utils/CategoryContext";

export const useMutationKategori = () => {
    const [loading, setLoading] = useState();
    const [error, setError] = useState();
    const { fetchKategori } = useCategoryContext();

    const add = async (data) => {
        setLoading(true);
        setError(null)

        try {

            const res = await addKategori(data);
            if (res?.success) {
                fetchKategori && fetchKategori()
            }
            return res;

        } catch (err) {
            setError(err)
            console.error("Error add category:", err)
        } finally {
            setLoading(false);
        }
    }

    const update = async (data) => {
        setLoading(true);
        setError(null)

        try {

            const res = await updateKategori(data);
            if (res.success) {
                fetchKategori && fetchKategori()
            }
            return res;

        } catch (err) {
            setError(err)
            console.error("Error update category:", err)
        } finally {
            setLoading(false);
        }
    }

    const remove = async (id_kategori) => {
        setLoading(true);
        setError(null)

        try {
            const res = await deleteKategori(id_kategori);
            if (res.success) {
                fetchKategori && fetchKategori()
            }
            return res;

        } catch (err) {
            setError(err)
            console.error("Error delete category:", err)
        } finally {
            setLoading(false);
        }
    }

    return {
        add,
        update,
        remove,
        loading,
        error
    }
}