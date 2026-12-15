type SearchFormProps = {
  query: string;
  onSearch: (query: string) => void;
};

const SearchForm = ({ query, onSearch }: SearchFormProps) => {
  function handleSearch(formData: FormData) {
    onSearch(String(formData.get("q")).trim());
  }

  return (
    <search className="mb-6">
      <form
        action={handleSearch}
        className="flex flex-col sm:flex-row gap-3"
      >
        <div className="flex-1">
          <label htmlFor="q" className="block text-sm font-medium text-slate-700 mb-1">
            Buscar por el título
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={query}
            className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
          Buscar
        </button>
      </form>
    </search>
  );
};

export default SearchForm;
