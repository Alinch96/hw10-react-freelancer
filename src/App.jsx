import './App.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import AppRoutes from './router/AppRoutes'

function App() {


  return (
    <>
     <Header/>
     <main>
      <AppRoutes/>
     </main>
     <Footer/>
    </>
  )
}

export default App
