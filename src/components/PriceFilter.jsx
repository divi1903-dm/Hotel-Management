function PriceFilter({ min, max, setMin, setMax, onApply, onReset, error }) {
  return (
    <div className="price-filter">
      <input type="number" className="input" placeholder="Min price" value={min} onChange={(e) => setMin(e.target.value)} />
      <input type="number" className="input" placeholder="Max price" value={max} onChange={(e) => setMax(e.target.value)} />
      <button className="btn btn-primary" onClick={onApply}>Apply Filter</button>
      <button className="btn btn-light" onClick={onReset}>Reset Filter</button>
      {error && <p className="error full">{error}</p>}
    </div>
  );
}

export default PriceFilter;
