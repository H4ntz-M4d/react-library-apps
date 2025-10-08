import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { useState } from "react";

export const CategoryForm = ({ openForm, setOpenForm, formData, setFormData, onAddOrUpdate }) => {

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData((draft) => {
      draft[name] = value
    }) 
  }

  const handleClose = () => {
    setOpenForm(false)
    setFormData({
      id_kategori: "",
      kd_kategori: "",
      nama_kategori: ""
    })
  }

  return (
    <>
      <Dialog open={openForm} onClose={() => handleClose()} className="relative z-10">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto text-gray-700">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <DialogPanel
              transition
              className="relative transform overflow-hidden rounded-lg bg-gray-100 text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
            >
              <div className="my-10">
                <div className="text-center my-3">
                  <h3 className="font-semibold text-xl">Tambah Data Kategori</h3>
                </div>
                <form onSubmit={onAddOrUpdate}>
                  <div className="flex flex-col my-5 mx-5 gap-2">
                    <label htmlFor="">Kode Kategori</label>
                    <input
                      type="text"
                      name="kd_kategori"
                      value={formData?.kd_kategori || ""}
                      onChange={handleChange}
                      className="border py-1.5 px-4 rounded-md"
                    />
                  </div>
                  <div className="flex flex-col my-5 mx-5 gap-2">
                    <label htmlFor="">Nama Kategori</label>
                    <input
                      type="text"
                      name="nama_kategori"
                      value={formData?.nama_kategori || ""}
                      onChange={handleChange}
                      className="border py-1.5 px-4 rounded-md"
                    />
                  </div>
                  <div className="text-center">
                    <button type="submit" className="py-2 px-5 rounded-md bg-blue-500 text-white hover:bg-blue-400 ">Add Data</button>
                  </div>
                </form>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
};
