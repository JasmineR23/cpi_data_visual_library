import Papa from "papaparse"

export function loadCPI(){
    return new Promise((resolve, reject) =>{
        Papa.parse("/cpi_dataset.csv", {
            download: true,
            header: true,
            dynamicTyping: true,
            complete: (results) => resolve(results.data),
            error: reject,
        });
    });
}