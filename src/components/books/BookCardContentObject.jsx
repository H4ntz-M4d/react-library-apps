import { useState } from "react";
import { useImmer } from "use-immer";

export const BookCardContentObject = () => {
  const [item, setItems] = useImmer({});
  const [data, setData] = useImmer({
    hari: "",
    materi: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItems((prevItems) => {
      prevItems[name] = value;
    });
  };

  const handleClick = (e) => {
    e.preventDefault();
    setData(item);
  };

  return (
    <>
      <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        Event Handler Input Object Content
      </h5>
      <p className="font-normal text-gray-700 dark:text-gray-400">
        Here are the biggest enterprise technology acquisitions of 2021 so far,
        in reverse chronological order.
      </p>
      <form>
        <input
          type="text"
          name="hari"
          className="border my-3 rounded-md p-2"
          onChange={handleChange}
        />
        <input
          type="text"
          name="materi"
          className="border my-3 rounded-md p-2"
          onChange={handleChange}
        />
        <button onClick={handleClick}>Submit</button>
      </form>
      <p className="font-normal text-gray-700 dark:text-gray-400">
        Data object di bawah ⬇️
      </p>
      <p>
        {data.hari} : {data.materi}
      </p>
    </>
  );
};
