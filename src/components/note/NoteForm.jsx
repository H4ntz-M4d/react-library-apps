import { useState } from "react"

export const NoteForm = ({ onAddNote }) => {
    const [text, setText] = useState();

    const handleChange = (e) => {
        setText(e.target.value)
    }

    const handleClick = () => {
        onAddNote(text)
        setText("")
    }

    return(
        <div className="flex gap-3 my-5">
            <input type="text" className="bg-white border border-gray-600 rounded-md py-1 px-3" name="text" value={text} onChange={handleChange} />
            <button className="bg-green-500 text-white py-1 px-4 rounded" onClick={handleClick}>Add Text</button>
        </div>
    )
}