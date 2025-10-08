import { useState } from "react";

export const NoteItem = ({ note, onChange, onDelete }) => {
  const [isEdting, setIsEditing] = useState();

  let component;

  const handleChange = (e) => {
    const newNote = { ...note, text: e.target.value };
    onChange(newNote);
  };

  const handleChangeDone = (e) => {
    const newNote = { ...note, done: e.target.checked };
    onChange(newNote);
  };

  if (isEdting) {
    component = (
      <div className="flex gap-3 items-center">
        <input
          className="bg-white border border-gray-600 rounded-md py-1 px-3"
          type="text"
          value={note.text}
          onChange={handleChange}
        />
        <button
          className="bg-green-500 text-white py-1 px-4 rounded"
          onClick={() => setIsEditing(false)}
        >
          Save
        </button>
      </div>
    );
  } else {
    component = (
      <div className="flex gap-3 items-center">
        {note.text}
        <button
          className="bg-yellow-500 text-white py-1 px-4 rounded"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
      </div>
    );
  }

  return (
    <div className="flex gap-3 items-center">
      <input
        type="checkbox"
        className="bg-white border border-gray-600 rounded-md py-1 px-3"
        checked={note.done}
        onChange={handleChangeDone}
      />
      <label>{component}</label>
      <button
        className="bg-red-500 text-white py-1 px-4 rounded"
        onClick={() => onDelete(note)}
      >
        Delete
      </button>
    </div>
  );
};
