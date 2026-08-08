function SearchBar({ search, setSearch }) {
  return (
    <div className="max-w-3xl mx-auto my-10">
      <input
        type="text"
        placeholder="Search plants..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
      />
    </div>
  );
}

export default SearchBar;