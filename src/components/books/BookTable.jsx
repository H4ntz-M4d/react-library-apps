// import { useBooks } from "../hooks/useBooks";
import useDeleteBook from "../../hooks/hooks-book/useDeleteBook";
import { useBooksContext } from "../../utils/BookContext";

const BookTable = ({ setOpenForm, setEditMode, setFormData }) => {
  const { buku, fetchBook, pagination, setPagination } = useBooksContext();
  //   const { buku, fetchBook } = useBooks();
  const { deleteBookData } = useDeleteBook();

  const handlePageChange = (page) => {
    if (page < 1 || page > pagination.totalPages) return;
    fetchBook(page, pagination.limit);
  };

  const handleLimitChange = (e) => {
    const newLimit = parseInt(e.target.value);
    setPagination((prev) => ({ ...prev, limit: newLimit }));
    fetchBook(1, newLimit); // reset ke halaman 1
  };

  const pageNumbers = [];
  for (let i = 1; i <= pagination.totalPages; i++) {
    pageNumbers.push(i);
  }

  const handleEdit = (data) => {
    setFormData({
      id_buku: data.id_buku,
      id_kategori: data.id_kategori,
      kd_buku: data.kd_buku,
      nama_buku: data.nama_buku
    })
  }

  const handleAdd = () => {
    setFormData({
      id_buku: "",
      id_kategori: "",
      kd_buku: "",
      nama_buku: ""
    })
  }

  const handleDelete = async (id_buku) => {
    if (window.confirm("Apakah anda yakin ingin menghapusnya?")) {
      try {
        await deleteBookData(id_buku);
        await fetchBook();
        console.log("Berhasil menghapus buku")
      } catch (err) {
        console.log("Maaf terjadi kesalahan dalam menghapus data")
      }
    }
  };

  return (
    <div className="rounded-xl p-10 bg-amber-100 shadow-xl container relative overflow-x-auto my-10 font-noto">
      <div className="flex flex-wrap justify-between items-center mb-5">
        <h2>Daftar Buku</h2>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={() => {
            setOpenForm(true)
            setEditMode(false)
            handleAdd()
          }}
        >
          Tambah Buku
        </button>
      </div>
      <table className="table-auto w-full">
        <thead>
          <tr>
            <th
              className="py-5 px-5 w-10 text-gray-600"
              style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
            >
              No
            </th>
            <th
              className="py-5 px-5 w-40 text-gray-600"
              style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
            >
              Kategori
            </th>
            <th
              className="py-5 px-5 w-40 text-gray-600"
              style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
            >
              Kode Buku
            </th>
            <th
              className="py-5 px-5 w-100 text-gray-600"
              style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
            >
              Nama Buku
            </th>
            <th
              className="py-5 px-5 w-60 text-gray-600"
              style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
            >
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {buku?.map((book) => (
            <tr key={book.id_buku}>
              <td
                className="py-5 px-5 border-y text-gray-600 font-semibold w-10"
                style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
              >
                {buku.indexOf(book) + 1}
              </td>
              <td
                className="py-5 px-5 border-y text-gray-600 font-semibold w-20"
                style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
              >
                {book.nama_kategori}
              </td>
              <td
                className="py-5 px-5 border-y text-gray-600 font-semibold w-30"
                style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
              >
                {book.kd_buku}
              </td>
              <td
                className="py-5 px-5 border-y text-gray-600 font-semibold w-100"
                style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
              >
                {book.nama_buku}
              </td>
              <td
                className="py-5 px-5 border-y text-gray-600 font-semibold text-center"
                style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
              >
                <button className="bg-yellow-500 mx-3 text-white py-1 px-4 rounded-md" onClick={() => {
                  handleEdit(book)
                  setEditMode(true)
                  setOpenForm(true)
                }}>
                  Update
                </button>
                <button
                  className="bg-red-500 mx-3 text-white py-1 px-4 rounded-md"
                  onClick={() => handleDelete(book.id_buku)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex flex-col sm:flex-row justify-between items-center mt-5 gap-4">
        {/* Limit selector */}
        <div className="flex items-center gap-2">
          <span>Tampilkan</span>
          <select
            value={pagination.limit}
            onChange={handleLimitChange}
            className="border rounded px-2 py-1"
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
          <span>data per halaman</span>
        </div>

        {/* Page buttons */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => handlePageChange(pagination.currentPage - 1)}
            disabled={pagination.currentPage === 1}
            className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
          >
            Prev
          </button>

          {pageNumbers.map((num) => (
            <button
              key={num}
              onClick={() => handlePageChange(num)}
              className={`px-3 py-1 rounded ${
                num === pagination.currentPage
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              }`}
            >
              {num}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(pagination.currentPage + 1)}
            disabled={pagination.currentPage === pagination.totalPages}
            className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {/* Info jumlah data */}
      <div className="mt-3 text-gray-600 text-sm text-center sm:text-right">
        Menampilkan {(pagination.currentPage - 1) * pagination.limit + 1} -{" "}
        {Math.min(pagination.currentPage * pagination.limit, pagination.totalData)}{" "}
        dari {pagination.totalData} data
      </div>


    </div>
  );
};

export default BookTable;
