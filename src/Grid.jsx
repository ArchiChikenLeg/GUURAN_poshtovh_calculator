import Cell from './Cell.jsx'
import { useState, useEffect } from 'react'
import './App.css'
function Grid({rows, cols}) {

  const [gridMap, setGridMap] = useState(Array.from({ length: rows }, () => Array.from({ length: cols }, () => ({ status: null }))));

  useEffect(() => {
    setGridMap(prevGridMap => 
      Array.from({ length: rows }, (_, rowIndex) =>
        Array.from({ length: cols }, (_, colIndex) => ({
          status: prevGridMap?.[rowIndex]?.[colIndex]?.status ?? null
        }))
      )
    );
  }, [rows, cols]);

  const toggleCell = (rowIndex, colIndex) => {
    const newGridMap = gridMap.map(row => [...row]);
    const currentStatus = newGridMap[rowIndex][colIndex].status;
    newGridMap[rowIndex][colIndex].status = currentStatus === 'active' ? null : 'active';
    setGridMap(newGridMap);
  }

  const setMeStatus = (rowIndex, colIndex) => {
    const newGridMap = gridMap.map(row => [...row]);
    const currentStatus = newGridMap[rowIndex][colIndex].status;
    newGridMap[rowIndex][colIndex].status = currentStatus === 'me' ? null : 'me';
    setGridMap(newGridMap);
  }

  return (
    <div className="grid">
     {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="grid-row">
          {Array.from({length: cols}).map((_, colIndex) => (
            <Cell key={`${rowIndex}-${colIndex}`} rowIndex={rowIndex} colIndex={colIndex} onClick={toggleCell} onRightClick={setMeStatus} status={gridMap?.[rowIndex]?.[colIndex]?.status ?? null} />
          ))}
        </div>
     ))}
    </div>
  )
}

export default Grid