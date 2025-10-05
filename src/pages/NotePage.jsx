import { useImmer } from "use-immer";
import { NoteList } from "../components/note/NoteList";
import { NoteForm } from "../components/note/NoteForm";

let id = 0;

const initialData = [
    {id: id++, text: "Learn Html", done: false},
    {id: id++, text: "Learn CSS", done: false},
    {id: id++, text: "Learn Javascript", done: false},
    {id: id++, text: "Learn React JS", done: false},
]

export const NotePage = () => {
    const [notes, setNotes] = useImmer(initialData)
    
    const handleAddNote = (text) => {
        setNotes(draft => {
            draft.push({
                id: id++,
                text,
                done: true,
            })
        })
    }
    const handleChangeNote = (note) => {
        setNotes((draft) => {
            const index = draft.findIndex(item => item.id === note.id)
            draft[index] = note;
        })
    }

    const handleDeleteNote = (note) => {
        setNotes((draft) => {
            const index = draft.findIndex(item => item.id === note.id)
            draft.splice(index, 1);
        })
    }
    
    return (
        <div className="flex flex-col items-center my-8">
            <h1>Note App</h1>
            <NoteForm onAddNote={handleAddNote} />
            <NoteList notes={notes} onChange={handleChangeNote} onDelete={handleDeleteNote} />
        </div>
    )
}