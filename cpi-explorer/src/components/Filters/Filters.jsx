import React from 'react'
import './Filters.css'

const Filters = ({data, filters, setFilters}) => {

    const geos = Array.from(new Set(data.map((d)=>d.GEO))).sort();
     const categories = Array.from(new Set(data.map((d) => d.PRODUCT_GROUP))).sort();

  return (
    <div className='filters'>
      <select value={filters.geo} onChange={(e) => setFilters({...filters, geo: e.target.value})}>
        <option value="">All regions</option>
        {geos.map((g) => (
            <option key={g} value={g}>
                {g}
            </option>
        ))}
      </select>

      <select value={filters.category}  onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
        <option value="">All categories</option>
        {categories.map((c)=>(
            <option key={c} value={c}>
                {c}
            </option>
        ))}
      </select>

      <input type="month" value={filters.start} onChange={(e) => setFilters({...filters, start: e.target.value})}/>

      <input type="month" value={filters.end} onChange={(e)=> setFilters({...filters, end: e.target.value})}/>

    </div>
  )
}

export default Filters
