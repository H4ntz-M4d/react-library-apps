import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import useStoreBook from "../../hooks/hooks-book/useStoreBook";
import { useCategorys } from "../../hooks/hooks-book/useKategori";
import { useBooksContext } from "../../utils/BookContext";
import useUpdateBook from "../../hooks/hooks-book/useUpdateBook";

const BookForm = ({
  openForm,
  setOpenForm,
  isFormData,
  onEdit,
  setFormData,
}) => {
  const { fetchBook } = useBooksContext();
  const { kategori } = useCategorys();
  const { loading, error, createBook } = useStoreBook();
  const { editBook } = useUpdateBook();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => {
      prevData[name] = value;
    });
  };

  console.log(isFormData)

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
      setOpenForm(); // Close form after successful submission
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <>
      <Dialog open={openForm} onClose={setOpenForm} className="relative z-10">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto text-gray-700">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <DialogPanel
              transition
              className="relative transform overflow-hidden rounded-lg bg-gray-800 text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
            >
              <form onSubmit={handleSubmit}>
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="sm:flex sm:items-start">
                    <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                      <DialogTitle
                        as="h3"
                        className="text-base font-semibold"
                      >
                        {onEdit ? "Edit Data Buku" : "Add Data Buku"}
                      </DialogTitle>
                      <div className="mt-2 font-semibold">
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
                            className="border-2 border-gray-400 focus:border-gray-600 focus:outline focus:outline-gray-100 rounded-md w-100 py-2 px-4 "
                          >
                            <option value="" className="bg-white">
                              Select option
                            </option>
                            {kategori?.map((ktg) => (
                              <option
                                key={ktg.id_kategori}
                                value={ktg.id_kategori}
                                className="bg-white"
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
                            className="border-2 border-gray-400 focus:border-gray-600 focus:outline focus:outline-gray-100 rounded-md w-100 py-2 px-4 "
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
                            className="border-2 border-gray-400 focus:border-gray-600 focus:outline focus:outline-gray-100 rounded-md w-100 py-2 px-4 "
                            name="nama_buku"
                            value={isFormData.nama_buku}
                            onChange={handleChange}
                          />
                        </div>
                        {error && (
                          <p className="text-red-500">Error: {error.message}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              <div className="bg-gray-200 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                <button
                  type="submit"
                  onClick={() => setOpenForm(false)}
                  disabled={loading}
                  className="inline-flex w-full justify-center rounded-md bg-green-500 px-3 py-2 text-sm font-semibold text-white hover:bg-green-400 sm:ml-3 sm:w-auto"
                >
                  {loading
                    ? "Loading..."
                    : onEdit
                    ? "Update Data"
                    : "Tambah Data"}
                </button>
                <button
                  type="button"
                  data-autofocus
                  onClick={() => setOpenForm(false)}
                  className="mt-3 inline-flex w-full justify-center rounded-md bg-red-500 px-3 py-2 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-red-500/50 sm:mt-0 sm:w-auto"
                >
                  Cancel
                </button>
              </div>
              </form>

            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default BookForm;
