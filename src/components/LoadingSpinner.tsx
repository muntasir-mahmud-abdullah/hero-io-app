import { FaCircleNotch } from 'react-icons/fa';

const LoadingSpinner = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <FaCircleNotch className="animate-spin text-5xl text-blue-600 mb-4" />
      <h2 className="text-xl font-semibold text-gray-700">Loading Application...</h2>
    </div>
  );
};

export default LoadingSpinner;
