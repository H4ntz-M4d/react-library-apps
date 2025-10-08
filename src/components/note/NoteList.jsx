import { NoteItem } from "./NoteItem"

export const NoteList = ({notes, onChange, onDelete}) => {
    return (
        <ul>
            {notes.map(note => (
                <li key={note.id} className="my-3">
                    <NoteItem note={note} onChange={onChange} onDelete={onDelete} />
                </li>
            ))}
        </ul>
    )
    
}