export const BookCard = ({children}) => {
  return (
    <>
      <div className="block my-5 max-w-md p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
        {children}
      </div>
    </>
  );
};
