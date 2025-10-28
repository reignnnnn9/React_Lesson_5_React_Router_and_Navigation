import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Planets from './components/Planets'
import Person from './components/Person'
import Form from './components/Form'

function App() {

  return (
      <BrowserRouter>
        <Form />
        <Routes>
          <Route path='/people/:id' element={<Person />} />
          <Route path='/planets/:id' element={<Planets />} />
        </Routes>
      </BrowserRouter>
  )
};

export default App
