
import { Route, Routes } from 'react-router'
import './App.css'
import Header from './components/Header/Header'
import Main from './pages/Main/Main'

function App() {

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Main />} />
        </Routes>
      </main>
    </>
  )
}

export default App
