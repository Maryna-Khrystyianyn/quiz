const Header = () => {
  return (
    <div className="h-20 shadow-xl px-5 flex justify-between items-center sm:px-20 lg:px-50">
      <h1 className="text-2xl font-bold text-violet-900"> Quiz </h1>
      <button className="border border-violet-900 py-1 px-5 rounded-3xl hover:bg-violet-900 hover:text-white transition-all duration-500">Start New Quiz</button>
    </div>
  );
};

export default Header;
