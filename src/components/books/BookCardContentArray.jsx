import { useState } from "react";
import { useImmer } from "use-immer";

export const BookCardContentArray = () => {
  const [item, setItem] = useState({});
  const [items, setItems] = useImmer([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleClick = (e) => {
    e.preventDefault();
    try {
      setItems((data) => {
        data.push({
          nilai: item.nilai
        })
      });
      setItem({});
    } catch (error) {
      console.error(error)
    }
  };

  return (
    <>
      <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        Event Handler Input Array Content
      </h5>
      <p className="font-normal text-gray-700 dark:text-gray-400">
        Here are the biggest enterprise technology acquisitions of 2021 so far,
        in reverse chronological order.
      </p>
      <form>
        <input
          type="text"
          name="nilai"
          className="border my-5 me-3 p-3"
          onChange={handleChange}
        />
        <button onClick={handleClick}>Add data array</button>
      </form>
      <p className="font-normal text-gray-700 dark:text-gray-400">
        Data Array di bawah ⬇️
      </p>
      <ul>
        {items.map((data, index) => {
          return (
            <li key={index}>{data.nilai}</li>
          )
        })}
      </ul>
    </>
  );
};
