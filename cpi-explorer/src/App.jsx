import React, { useState, useEffect, useMemo } from "react";
import { loadCPI } from "./utils/loadCPI";
import Filters from "./components/Filters/Filters.jsx";
import Chart from "./components/Chart/Chart.jsx";
import Summary from "./components/Summary/Summary.jsx";
import "./App.css";

const App = () => {

  const [rawData, setRawData] = useState([]);
  const [filters, setFilters] = useState({
    geo: "",
    category: "",
    start: "2010-01",
    end: "2024-12",
  });

  useEffect(() => {
    loadCPI().then(setRawData).catch(console.error);
  }, []);

  const filtered = useMemo(() => {
    return rawData.filter((row) => {
      if (!row.REF_DATE || !row.VALUE) return false;

      const dateStr = String(row.REF_DATE).slice(0, 7); // assume YYYY-MM or YYYY-MM-DD

      if (filters.geo && row.GEO !== filters.geo) return false;
      if (filters.category && row.PRODUCT_GROUP !== filters.category) return false;
      if (filters.start && dateStr < filters.start) return false;
      if (filters.end && dateStr > filters.end) return false;

      return true;
    });
  }, [rawData, filters]);

  return (
    <div className='app'>
      <h1>CPI Explorer</h1>
      <Filters data={rawData} filters={filters} setFilters={setFilters} />
      <Chart data={filtered} />
      <Summary data={filtered} />
    </div>
  )
}

export default App
