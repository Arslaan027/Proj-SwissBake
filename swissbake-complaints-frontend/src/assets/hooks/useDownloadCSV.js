import { useCallback } from "react";

const useDownloadCSV = () => {
  // Function to convert JSON to CSV
  const jsonToCSV = (jsonData) => {
    const keys = Object.keys(jsonData[0]); // Get the headers (keys)
    const csvRows = [];
    

    // Create CSV header
    csvRows.push(keys.join(","));

    // Create CSV rows
    jsonData.forEach((item) => {
      const values = keys.map((key) => `"${item[key]}"`);
      csvRows.push(values.join(","));
    });

    return csvRows.join("\n");
  };

  // Hook function to trigger CSV download
  const downloadCSV = useCallback((data, filename = "report.csv") => {
    const csvData = jsonToCSV(data);
    const blob = new Blob([csvData], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  return downloadCSV;
};

export default useDownloadCSV;
