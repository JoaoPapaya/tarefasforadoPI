import { useState } from 'react'
import './App.css'

function App() {
  const [contagem, setContagem] = useState(0)

  return (
    <>
        <button onClick={() => setContagem((contagem) => contagem + 1)}>
          clique para adicionar à contagem
        </button>

        <button onClick={() => setContagem((contagem) => contagem - 1)}>
          clique para remover à contagem
        </button>

        <p>
          a contagem é {contagem}
        </p>
    </>
  )
}

export default App
