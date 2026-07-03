import './Cell.css'
import { useState } from 'react'

function Cell({ rowIndex, colIndex, status, onClick, onRightClick }) {

  const handleRightClick = (e) => {
    e.preventDefault();
    onRightClick(rowIndex, colIndex);
  }

  const statusClass = status === 'active' ? 'active' : status === 'me' ? 'me' : '';

  return (
    <div className={`cell-wrap ${statusClass}`} onClick={() => onClick(rowIndex, colIndex)} onContextMenu={handleRightClick}>
      {rowIndex},{colIndex}
    </div>
  )
}

export default Cell