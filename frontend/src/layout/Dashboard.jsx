import { Link, Outlet } from 'react-router'
import storeAuth from '../context/storeAuth'

const Dashboard = () => {

    const { clearToken } = storeAuth()

    return (
        <div className='min-h-screen bg-gray-100'>
            <div className='flex justify-between items-center px-6 py-4 bg-gray-800 text-white'>
                <h2 className='text-2xl font-black'>FreelanceCalc</h2>
                <div className='flex items-center gap-4'>
                    <span className='text-sm'>Sesión iniciada</span>
                    <Link to='/' onClick={() => clearToken()} className="text-white text-md block hover:bg-red-900 text-center bg-red-800 px-4 py-1 rounded-lg">Salir</Link>
                </div>
            </div>
            <div className='p-8'>
                <div className='bg-white rounded-xl p-8 shadow-sm text-center'>
                    <h1 className='text-3xl font-semibold text-gray-700 mb-2'>Bienvenido(a) a FreelanceCalc</h1>
                    <p className='text-gray-500'>Has iniciado sesión correctamente.</p>
                </div>
                <Outlet />
            </div>
        </div>
    )
}

export default Dashboard
