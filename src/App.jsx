import './App.css'
import Dashboard from './Components/DashBoard/DashBoard'
import Navbar from './Components/NavBar/NavBar'
import RevenueChart from './Components/RevenueChart/RevenueChart'
import Sidebar from './Components/SideBar/SideBar'

function App() {

  return (
    <div className='flex min-h-screen'>

      <Sidebar />

      <div className='flex-1'>
        <Navbar></Navbar>
        <Dashboard></Dashboard>
        <RevenueChart></RevenueChart>
      </div>

    </div>
  )
}

export default App
