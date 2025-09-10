import React from 'react'
import './Quiz.css'

const App = () => {
  return(
    <div className='container'>
        <h1>Quiz App</h1>
        <hr />
        <h2>1) Questao 01</h2>
        <ul>
            <li>a</li>
            <li>b</li>
            <li>c</li>
            <li>d</li>
        </ul>
        <button>Next</button>
        <div className='index'>1 of 5 questions</div>

    </div>
  )
}

export default App