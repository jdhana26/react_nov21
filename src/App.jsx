import { useState } from 'react'

import './App.css'
import Button from './assets/components/Button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <section>
          <Button />

        </section>
      </div>
    </>
  )
}

export default App
