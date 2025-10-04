// import { useBooks } from "../hooks/useBooks";
import useDeleteBook from "../../hooks/hooks-book/useDeleteBook";
import { useBooksContext } from "../../utils/BookContext";

const BookTable = ({ isShow, setEditMode, onSetFormData }) => {
  const { buku, fetchBook } = useBooksContext();
  //   const { buku, fetchBook } = useBooks();
  const { deleteBookData } = useDeleteBook();

  const handleEdit = (data) => {
    onSetFormData({
      id_buku: data.id_buku,
      id_kategori: data.id_kategori,
      kd_buku: data.kd_buku,
      nama_buku: data.nama_buku
    })
  }

  const handleAdd = () => {
    onSetFormData({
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
    <div className="rounded-xl p-10 bg-gray-900 shadow-xl container relative overflow-x-auto">
      <h2>Daftar Buku</h2>
      <table className="table-auto w-full">
        <thead>
          <tr>
            <th
              className="py-5 px-5 w-10"
              style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
            >
              No
            </th>
            <th
              className="py-5 px-5 w-40"
              style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
            >
              Kategori
            </th>
            <th
              className="py-5 px-5 w-40"
              style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
            >
              Kode Buku
            </th>
            <th
              className="py-5 px-5 w-100"
              style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
            >
              Nama Buku
            </th>
            <th
              className="py-5 px-5 w-60"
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
                className="py-5 px-5 border-y w-10"
                style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
              >
                {buku.indexOf(book) + 1}
              </td>
              <td
                className="py-5 px-5 border-y w-20"
                style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
              >
                {book.nama_kategori}
              </td>
              <td
                className="py-5 px-5 border-y w-30"
                style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
              >
                {book.kd_buku}
              </td>
              <td
                className="py-5 px-5 border-y w-100"
                style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
              >
                {book.nama_buku}
              </td>
              <td
                className="py-5 px-5 border-y text-center"
                style={{ borderColor: "rgba(151, 151, 151, 0.37)" }}
              >
                <button className="bg-yellow-500 mx-3 text-white py-1 px-4 rounded-md" onClick={() => {
                  handleEdit(book)
                  setEditMode(true)
                  isShow(true)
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
      <button
        className="bg-blue-500 text-white mt-4 px-4 py-2 rounded"
        onClick={() => {
          isShow(true)
          setEditMode(false)
          handleAdd()
        }}
      >
        Tambah Buku
      </button>
    </div>
  );
};

export default BookTable;
