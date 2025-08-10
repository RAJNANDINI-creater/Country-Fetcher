const CountryCard = ({ country }) => {
  return (
    <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded shadow-md overflow-hidden">
      <img
        src={country.flags.svg}
        alt={country.name.common}
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <h2 className="font-bold text-lg mb-2">{country.name.common}</h2>
        <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
        <p><strong>Region:</strong> {country.region}</p>
        <p><strong>Capital:</strong> {country.capital?.[0] || 'N/A'}</p>
      </div>
    </div>
  );
};

export default CountryCard;
