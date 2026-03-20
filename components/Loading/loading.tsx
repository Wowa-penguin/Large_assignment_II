const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] gap-3">
      <div className="w-10 h-10 border-4 border-gray-300 border-t-gray-800 rounded-full animate-spin"></div>
      <p>Loading...</p>
    </div>
  );
};

export default Loading;
