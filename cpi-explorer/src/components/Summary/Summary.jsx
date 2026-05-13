import React, { useMemo } from 'react'
import './Summary.css'

const Summary = ({ data }) => {
    const stats = useMemo(() => {
        if (!data.length) return null;

        const values = data.map((d) => Number(d.VALUE)).filter((v) => !Number.isNaN(v));
        if (!values.length) return null;

        const avg = values.reduce((a, b) => a + b, 0) / values.length;
        const min = Math.min(...values);
        const max = Math.max(...values);

        let yoy = null;
        if (values.length > 1 && values[0] !== 0) {
            yoy = ((values[values.length - 1] - values[0]) / values[0]) * 100;
        }

        return { avg, min, max, yoy };
    }, [data]);

    if (!stats) return null;
    return (
        <div className='summary'>
            <p>Average: {stats.avg.toFixed(2)}</p>
            <p>Min: {stats.min.toFixed(2)}</p>
            <p>Max: {stats.max.toFixed(2)}</p>
            {stats.yoy !== null && <p>Change over period: {stats.yoy.toFixed(2)}%</p>}

        </div>
    )
}

export default Summary
