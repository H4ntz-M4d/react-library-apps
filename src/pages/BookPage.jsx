import { useState } from "react";
import BookTable from "../components/books/BookTable";
import BookForm from "../components/books/BookForm";
import { BooksProvider } from "../utils/BookContext";
import { BookCard } from "../components/books/BookCard";
import { BookCardContentArray } from "../components/books/BookCardContentArray";
import { BookCardContentObject } from "../components/books/BookCardContentObject";
import { useImmer } from "use-immer";

const BookPage = () => {
  const [openForm, setOpenForm] = useState(false);
  const [onEdit, setEdit] = useState(false);
  const [formData, setFormData] = useImmer({
    id_buku: "",
    id_kategori: "",
    kd_buku: "",
    nama_buku: "",
  });

  return (
    <div className="w-dvw flex flex-col justify-center items-center">
      <BooksProvider>
        <div className="w-full max-w-7xl px-5">
          <BookTable
            setOpenForm={() => setOpenForm(true)}
            setEditMode={setEdit}
            setFormData={setFormData}
          />
          <BookForm
            openForm={openForm}
            setOpenForm={() => setOpenForm(false)}
            onEdit={onEdit}
            isFormData={formData}
            setFormData={setFormData}
          />
        </div>
      </BooksProvider>
      <div className="flex flex-wrap justify-center items-center gap-8">
        <BookCard>
          <BookCardContentArray />
        </BookCard>
        <BookCard>
          <BookCardContentObject />
        </BookCard>
      </div>
    </div>
  );
};

export default BookPage;
