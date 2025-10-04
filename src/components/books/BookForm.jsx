import { useState } from "react";
import useStoreBook from "../../hooks/hooks-book/useStoreBook";
import { useCategorys } from "../../hooks/hooks-book/useKategori";
import { useBooksContext } from "../../utils/BookContext";
import useUpdateBook from "../../hooks/hooks-book/useUpdateBook";

const BookForm = ({ show, onClose, isFormData, onEdit, setFormData }) => {
  const { fetchBook } = useBooksContext();
  const { kategori } = useCategorys();
  const { loading, error, createBook } = useStoreBook();
  const { editBook } = useUpdateBook();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (onEdit == true) {
        await editBook(isFormData);
        await fetchBook();
      } else {
        await createBook(isFormData);
        await fetchBook();
      }
      onClose(); // Close form after successful submission
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <>
      <div
        className={`fixed top-30 left-1/2 -translate-x-1/2
    w-1/2 bg-gray-900 py-6 px-5 rounded-xl shadow-lg
    transition-all duration-500 ease-in-out border
    ${
      show
        ? "opacity-100 translate-y-0"
        : "opacity-0 -translate-y-5 pointer-events-none"
    }
`}
      >
        <h2>{onEdit ? 'Edit Data Buku' : 'Add Data Buku'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="id_buku"
            onChange={handleChange}
            hidden
            value={isFormData.id_buku}
          />
          <div className="my-4">
            <label className="me-6">Kode Buku</label>
            <select
              name="id_kategori"
              value={isFormData.id_kategori}
              onChange={handleChange}
              className="border rounded-md w-100 py-2 px-4 "
            >
              <option value="" className="bg-gray-900">
                Select option
              </option>
              {kategori?.map((ktg) => (
                <option
                  key={ktg.id_kategori}
                  value={ktg.id_kategori}
                  className="bg-gray-900"
                >
                  {ktg.nama_kategori}
                </option>
              ))}
            </select>
          </div>
          <div className="my-4">
            <label className="me-6">Kode Buku</label>
            <input
              type="text"
              placeholder="Kode Buku"
              className="border rounded-md w-100 py-2 px-4 "
              name="kd_buku"
              onChange={handleChange}
              value={isFormData.kd_buku}
            />
          </div>
          <div className="my-4">
            <label className="me-6">Nama Buku</label>
            <input
              type="text"
              placeholder="Nama Buku"
              className="border rounded-md w-100 py-2 px-4 "
              name="nama_buku"
              value={isFormData.nama_buku}
              onChange={handleChange}
            />
          </div>

          <div className="flex justify-center gap-5">
            <button type="submit" disabled={loading}>
              {loading ? "Loading..." : (onEdit ? "Update Data" : "Tambah Data")}
            </button>
            <button type="button" onClick={onClose}>
              Close
            </button>
          </div>
          {error && <p className="text-red-500">Error: {error.message}</p>}
        </form>
      </div>
    </>
  );
};

export default BookForm;
