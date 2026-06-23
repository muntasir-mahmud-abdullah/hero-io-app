interface LoaderProps {
  message?: string;
  fullPage?: boolean;
}

const Loader = ({ message, fullPage = false }: LoaderProps) => {
  const containerClass = fullPage
    ? 'min-h-[60vh] flex flex-col items-center justify-center'
    : 'flex flex-col justify-center items-center h-48 w-full';

  return (
    <div className={containerClass}>
      <div className="relative w-16 h-16">
        <div className="absolute top-0 w-full h-full border-4 border-gray-200 rounded-full"></div>
        <div className="absolute top-0 w-full h-full border-4 border-primary rounded-full animate-spin border-t-transparent"></div>
      </div>
      {message && (
        <h2 className="text-xl font-semibold text-gray-700 mt-4">{message}</h2>
      )}
    </div>
  );
};

export default Loader;
