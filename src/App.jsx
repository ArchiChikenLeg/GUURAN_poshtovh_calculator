import { useState } from 'react'
import Grid from './Grid.jsx'
import './App.css'

function App() {

  const [cols, setCols] = useState(5)
  const [rows, setRows] = useState(5)
  
  const addColumn = () => {
    setCols(cols + 1)
  }

  const addRow = () => {
    setRows(rows + 1)
  }

  const delColumn = () => {
    if(cols > 1){
      setCols(cols - 1)
    }
  }

  const delRow = () => {
    if(rows > 1){
      setRows(rows - 1)
    }
  }

  return (
    <div className="App">
      <button className="btn" onClick={delColumn}>-</button>
      <div className="grid-container">
      <button className="btn" onClick={addRow}>+</button>
     <Grid rows={rows} cols={cols} className="grid"></Grid>
     <button className="btn" onClick={delRow}>-</button>
     </div>
     <button className="btn" onClick={addColumn}>+</button>
    </div>
  )
}

export default App
