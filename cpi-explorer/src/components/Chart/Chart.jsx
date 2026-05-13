import React, { useMemo } from 'react'
import './Chart.css'
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
    Filler
} from "chart.js";
import { Line } from "react-chartjs-2";


ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler);

ChartJS.defaults.datasets.line.fill = false;

const Chart = ({ data }) => {

    const chartData = useMemo(() => {
        if (!data.length) return null;

        const sorted = [...data].sort((a, b) =>
            String(a.REF_DATE).localeCompare(String(b.REF_DATE))
        );

        return {
            labels: sorted.map((d) => d.REF_DATE),
            datasets: [
                {
                    label: "CPI",
                    data: sorted.map((d) => d.VALUE),
                    borderColor: "#2563eb",
                    tension: 0.3,
                    fill: false,
                },
            ],
        };
    }, [data]);

    if (!chartData) return <p>No data for selected filters.</p>;

    return (
        <div style={{ height: 400 }}>
            <Line
                data={chartData}
                options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    elements: {
                        line: {
                            fill: false,   // <-- forces no fill
                        },
                    },
                }}
            />
        </div>
    )
}

export default Chart
