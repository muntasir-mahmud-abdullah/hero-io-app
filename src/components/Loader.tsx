
const Loader = () => {
  return (
    <div className="flex justify-center items-center h-48 w-full">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 w-full h-full border-4 border-gray-200 rounded-full"></div>
        <div className="absolute top-0 w-full h-full border-4 border-primary rounded-full animate-spin border-t-transparent"></div>
      </div>
    </div>
  );
};

export default Loader;
