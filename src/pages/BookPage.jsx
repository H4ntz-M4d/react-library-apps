import { useState, useEffect } from "react"
import BookTable from "../components/books/BookTable"
import BookForm from "../components/books/BookForm"
import { BooksProvider } from "../utils/BookContext"
import { BookCard } from "../components/books/BookCard"
import { BookCardContentArray } from "../components/books/BookCardContentArray"
import { BookCardContentObject } from "../components/books/BookCardContentObject"

const BookPage = () => {
    const [showForm, setShowForm] = useState(false)
    const [isEdit, setEdit] = useState(false)
    const [formData, setFormData] = useState({
        id_buku: "",
        id_kategori: "",
        kd_buku: "",
        nama_buku: "",
    });
    
    return(
        <div className="w-dvw flex flex-col justify-center items-center">
            <BooksProvider>
                <div className="w-full max-w-7xl px-5">
                    <BookTable isShow={() => setShowForm(true)} setEditMode={setEdit} onSetFormData={setFormData} />
                    <BookForm show={showForm} onClose={() => setShowForm(false)} onEdit={isEdit} isFormData={formData} setFormData={setFormData} />
                </div>
            </BooksProvider>
            <div className="flex justify-center items-center gap-8">
                <BookCard>
                    <BookCardContentArray />
                </BookCard>
                <BookCard>
                    <BookCardContentObject />
                </BookCard>
            </div>
        </div>
    )
}

export default BookPage