import { useState } from "react";
import { CategoryForm } from "../components/categories/CategoryForm";
import { CategoryTable } from "../components/categories/CategoryTable";
import { useMutationKategori } from "../hooks/hooks-category/useMutationKategori";
import { useImmer } from "use-immer";
import { CategoryProvider, useCategoryContext } from "../utils/CategoryContext";

const CategoryContent = () => {
  const { kategori, fetchKategori, pagination, setPagination } =
    useCategoryContext();
  const [openForm, setOpenForm] = useState(false);
  const { add, update, remove, loading, error } = useMutationKategori();
  const [formData, setFormData] = useImmer({
    id_kategori: "",
    kd_kategori: "",
    nama_kategori: "",
  });
  const [isEdit, setIsEdit] = useState();

  // crud
  const handleAddOrUpdate = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        const res = await update(formData);
        if (res?.success) {
          setFormData({
            id_kategori: "",
            kd_kategori: "",
            nama_kategori: "",
          });
          setOpenForm(false);
        }
      } else {
        const res = await add(formData);
        if (res?.success) {
          setFormData({
            id_kategori: "",
            kd_kategori: "",
            nama_kategori: "",
          });
          setOpenForm(false);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleRemove = async (id_kategori) => {
    if (window.confirm("Apakah anda yakin ingin menghapus data")) {
      try {
        const res = await remove(id_kategori);
        if (res?.success) {
          console.log("Data berhasil dihapus");
        }
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > pagination.totalPages) return;
    fetchKategori(page, pagination.limit);
  };

  const handleLimitChange = (e) => {
    const newLimit = parseInt(e.target.value);
    setPagination((prev) => ({
      ...prev,
      limit: newLimit,
    }));
    fetchKategori(1, newLimit);
  };

  const pageNumbers = [];
  for (let index = 1; index <= pagination.totalPages; index++) {
    pageNumbers.push(index);
  }
  return (
    <div className="flex flex-col items-center">
      <CategoryTable
        category={kategori}
        setOpenForm={setOpenForm}
        onRemove={handleRemove}
        setIsEdit={setIsEdit}
        setFormData={setFormData}
        onPageChange={handlePageChange}
        onLimitChange={handleLimitChange}
        getAllPageNumber={pageNumbers}
        pagination={pagination}
      />
      <CategoryForm
        openForm={openForm}
        setOpenForm={setOpenForm}
        formData={formData}
        setFormData={setFormData}
        onAddOrUpdate={handleAddOrUpdate}
      />
    </div>
  );
};

export const CategoryPage = () => {
  return (
    <CategoryProvider>
      <CategoryContent />
    </CategoryProvider>
  );
};
