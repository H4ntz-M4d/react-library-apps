export const CategoryTable = ({
  category,
  setOpenForm,
  onRemove,
  setFormData,
  setIsEdit,
  onPageChange,
  onLimitChange,
  getAllPageNumber,
  pagination,
}) => {
  return (
    <div className="flex flex-col gap-10 py-15 container px-5 max-w-6xl font-noto">
      <h3>List Category</h3>

      <div className="bg-white rounded-xl py-5 px-10 relative overflow-x-auto">
        <div className="flex sm:justify-end items-center my-5">
          <button
            onClick={() => setOpenForm(true)}
            className="bg-blue-500 rounded-md py-2 px-4 text-white hover:bg-blue-300"
          >
            Add Category
          </button>
        </div>
        <table className="table-auto mb-5">
          <thead>
            <tr>
              <th className="border-y border-gray-300 py-4 px-5 text-center w-10">
                No
              </th>
              <th className="border-y border-gray-300 py-4 px-5 text-center w-50">
                Kode Kategori
              </th>
              <th className="border-y border-gray-300 py-4 px-5 text-center w-100">
                Nama Kategori
              </th>
              <th className="border-y border-gray-300 py-4 px-5 text-center w-100">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {category?.map((data) => {
              return (
                <tr key={data.id_kategori}>
                  <td className="border-y border-gray-300 py-4 px-5 text-center ">
                    {category.indexOf(data) + 1}
                  </td>
                  <td className="border-y border-gray-300 py-4 px-5 text-center ">
                    {data.kd_kategori}
                  </td>
                  <td className="border-y border-gray-300 py-4 px-5 text-center ">
                    {data.nama_kategori}
                  </td>
                  <td className="border-y border-gray-300 py-4 px-5 text-center ">
                    <div className="flex gap-5 justify-center">
                      <button
                        className="py-2 px-5 bg-yellow-500 hover:bg-yellow-300 rounded-md text-white "
                        onClick={() => {
                          setOpenForm(true),
                            setFormData({
                              id_kategori: data.id_kategori,
                              kd_kategori: data.kd_kategori,
                              nama_kategori: data.nama_kategori,
                            }),
                            setIsEdit(true);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className="py-2 px-5 bg-red-500 hover:bg-red-300 rounded-md text-white "
                        onClick={() => onRemove(data.id_kategori)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="flex sm:flex-col md:flex-row justify-between">
          <div className="flex gap-3 items-center">
            <span>Tampilkan</span>
            <select
              value={pagination.limit}
              onChange={onLimitChange}
              className="border rounded-md py-1 px-1.5"
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="20">20</option>
            </select>
            <span>Data per Halaman</span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => onPageChange(pagination.currentPage - 1)}
              disabled={pagination.currentPage === 1}
              className="bg-gray-200 hover:bg-gray-100 rounded-md py-1 px-3 disabled:opacity-50"
            >
              Prev
            </button>
            {getAllPageNumber.map((num) => (
              <button
                key={num}
                onClick={() => onPageChange(num)}
                className={`py-1 px-3 rounded-md ${
                  num === pagination.currentPage
                    ? "text-white bg-blue-500 hover:bg-blue-400"
                    : "text-black bg-gray-200 hover:bg-gray-100"
                }`}
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => onPageChange(pagination.currentPage + 1)}
              disabled={pagination.currentPage === pagination.totalPages}
              className="bg-gray-200 hover:bg-gray-100 rounded-md py-1 px-3 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
