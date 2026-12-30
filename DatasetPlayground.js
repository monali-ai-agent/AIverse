import { useMemo, useRef, useState } from "react";
import Papa from "papaparse";
import "./DatasetPlayground.css";

function DatasetPlayground() {
  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [fileName, setFileName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const sampleData = [
    { Student: "Aarav", Course: "Machine Learning", Hours: 12, Score: 88, Status: "Completed" },
    { Student: "Meera", Course: "Data Science", Hours: 18, Score: 92, Status: "Completed" },
    { Student: "Kabir", Course: "Python Basics", Hours: 9, Score: 76, Status: "In Progress" },
    { Student: "Diya", Course: "Deep Learning", Hours: 15, Score: 95, Status: "Completed" },
    { Student: "Rohan", Course: "Statistics", Hours: 11, Score: 81, Status: "In Progress" },
    { Student: "Isha", Course: "Machine Learning", Hours: 14, Score: 90, Status: "Completed" }
  ];

  const applyParsedData = (rows, name) => {
    const cleanRows = rows.filter(row =>
      Object.values(row).some(value => String(value ?? "").trim() !== "")
    );
    if (!cleanRows.length) {
      setError("This file does not contain any data rows.");
      return;
    }

    const nextColumns = Object.keys(cleanRows[0]).filter(Boolean);
    setData(cleanRows);
    setColumns(nextColumns);
    setFileName(name);
    setSearchTerm("");
    setSortConfig({ key: null, direction: "asc" });
    setPage(1);
    setError("");
  };

  const handleFile = (file) => {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Please upload a CSV file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("The file is larger than 5 MB.");
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: "greedy",
      dynamicTyping: true,
      complete: (results) => {
        if (results.errors.length) {
          setError(results.errors[0].message);
          return;
        }
        applyParsedData(results.data, file.name);
      },
      error: () => setError("We could not read this CSV file.")
    });
  };

  const loadSample = () => {
    setError("");
    applyParsedData(sampleData, "student-sample.csv");
  };

  const clearDataset = () => {
    setData([]);
    setColumns([]);
    setFileName("");
    setSearchTerm("");
    setSortConfig({ key: null, direction: "asc" });
    setPage(1);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const filteredData = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    let rows = term
      ? data.filter(row =>
          Object.values(row).some(value =>
            String(value ?? "").toLowerCase().includes(term)
          )
        )
      : [...data];

    if (sortConfig.key) {
      rows = [...rows].sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        const aNumber = typeof aValue === "number";
        const bNumber = typeof bValue === "number";
        let result;

        if (aNumber && bNumber) {
          result = aValue - bValue;
        } else {
          result = String(aValue ?? "").localeCompare(String(bValue ?? ""), undefined, {
            numeric: true,
            sensitivity: "base"
          });
        }
        return sortConfig.direction === "asc" ? result : -result;
      });
    }
    return rows;
  }, [data, searchTerm, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visibleRows = filteredData.slice((safePage - 1) * pageSize, safePage * pageSize);

  const missingCount = useMemo(
    () => data.reduce((total, row) =>
      total + columns.reduce((count, column) => {
        const value = row[column];
        return count + (value === null || value === undefined || String(value).trim() === "" ? 1 : 0);
      }, 0),
    0),
    [data, columns]
  );

  const numericColumns = useMemo(
    () => columns.filter(column => data.some(row =>
      typeof row[column] === "number" && Number.isFinite(row[column])
    )),
    [data, columns]
  );

  const duplicateRows = useMemo(() => {
    const seen = new Set();
    let duplicates = 0;
    data.forEach(row => {
      const signature = JSON.stringify(row);
      if (seen.has(signature)) duplicates += 1;
      seen.add(signature);
    });
    return duplicates;
  }, [data]);

  const toggleSort = (column) => {
    setSortConfig(current => ({
      key: column,
      direction: current.key === column && current.direction === "asc" ? "desc" : "asc"
    }));
    setPage(1);
  };

  const exportCsv = () => {
    if (!filteredData.length) return;
    const csv = Papa.unparse(filteredData, { columns });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "dataset-playground-export.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dataset-container">
      <div className="dataset-header">
        <div>
          <span className="dataset-label">DATA EXPLORATION TOOL</span>
          <h2>Dataset Playground <span aria-hidden="true">📊</span></h2>
          <p>Upload a CSV, inspect your data, find patterns, and export a cleaned view.</p>
        </div>
        <div className="dataset-icon" aria-hidden="true">▦</div>
      </div>

      <div
        className={`dataset-upload ${isDragging ? "is-dragging" : ""}`}
        onDragEnter={(event) => { event.preventDefault(); setIsDragging(true); }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          handleFile(event.dataTransfer.files[0]);
        }}
      >
        <div className="dataset-upload-icon" aria-hidden="true">CSV</div>
        <div className="dataset-upload-copy">
          <strong>Drop your CSV file here</strong>
          <span>or choose one from your computer</span>
        </div>
        <div className="dataset-upload-actions">
          <input
            ref={fileInputRef}
            id="dataset-file"
            className="dataset-file-input"
            type="file"
            accept=".csv,text/csv"
            onChange={(event) => handleFile(event.target.files[0])}
          />
          <label className="dataset-primary-button" htmlFor="dataset-file">Choose file</label>
          <button type="button" className="dataset-secondary-button" onClick={loadSample}>
            Try sample data
          </button>
        </div>
      </div>

      {error && <div className="dataset-error" role="alert">{error}</div>}

      {data.length > 0 ? (
        <>
          <div className="dataset-summary">
            <div className="dataset-stat">
              <span>Rows</span>
              <strong>{data.length.toLocaleString()}</strong>
            </div>
            <div className="dataset-stat">
              <span>Columns</span>
              <strong>{columns.length}</strong>
            </div>
            <div className="dataset-stat">
              <span>Numeric columns</span>
              <strong>{numericColumns.length}</strong>
            </div>
            <div className={`dataset-stat ${missingCount ? "has-warning" : ""}`}>
              <span>Missing values</span>
              <strong>{missingCount}</strong>
            </div>
            <div className={`dataset-stat ${duplicateRows ? "has-warning" : ""}`}>
              <span>Duplicate rows</span>
              <strong>{duplicateRows}</strong>
            </div>
          </div>

          <div className="dataset-toolbar">
            <div className="dataset-file-name">
              <span className="dataset-status-dot"></span>
              <div>
                <strong>{fileName}</strong>
                <span>{filteredData.length} of {data.length} rows shown</span>
              </div>
            </div>
            <div className="dataset-tools">
              <label className="dataset-search">
                <span aria-hidden="true">⌕</span>
                <input
                  type="search"
                  placeholder="Search dataset..."
                  value={searchTerm}
                  onChange={(event) => { setSearchTerm(event.target.value); setPage(1); }}
                />
              </label>
              <button type="button" className="dataset-tool-button" onClick={exportCsv}>
                Export CSV
              </button>
              <button type="button" className="dataset-clear-button" onClick={clearDataset}>
                Clear
              </button>
            </div>
          </div>

          <div className="dataset-table-wrap">
            <table className="dataset-table">
              <thead>
                <tr>
                  <th className="dataset-index">#</th>
                  {columns.map(column => (
                    <th key={column} scope="col">
                      <button type="button" onClick={() => toggleSort(column)}>
                        <span>{column}</span>
                        <span className="dataset-sort">
                          {sortConfig.key === column
                            ? sortConfig.direction === "asc" ? "▲" : "▼"
                            : "↕"}
                        </span>
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row, rowIndex) => (
                  <tr key={`${safePage}-${rowIndex}`}>
                    <td className="dataset-index">{(safePage - 1) * pageSize + rowIndex + 1}</td>
                    {columns.map(column => {
                      const value = row[column];
                      const isMissing = value === null || value === undefined || String(value).trim() === "";
                      return (
                        <td key={column} className={isMissing ? "dataset-missing" : ""}>
                          {isMissing ? "—" : String(value)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            {!visibleRows.length && (
              <div className="dataset-no-results">No rows match your search.</div>
            )}
          </div>

          <div className="dataset-pagination">
            <label>
              Rows per page
              <select
                value={pageSize}
                onChange={(event) => { setPageSize(Number(event.target.value)); setPage(1); }}
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </label>
            <div className="dataset-page-controls">
              <span>Page {safePage} of {totalPages}</span>
              <button type="button" disabled={safePage === 1} onClick={() => setPage(safePage - 1)}>
                ‹
              </button>
              <button type="button" disabled={safePage === totalPages} onClick={() => setPage(safePage + 1)}>
                ›
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="dataset-empty">
          <div className="dataset-empty-icon" aria-hidden="true">⌗</div>
          <h3>No dataset loaded</h3>
          <p>Upload a CSV or try the sample dataset to start exploring.</p>
        </div>
      )}
    </div>
  );
}

export default DatasetPlayground;