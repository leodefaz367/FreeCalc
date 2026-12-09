import { useState } from "react"
import { MdVisibility, MdVisibilityOff } from "react-icons/md"
import { Link, useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { ToastContainer } from 'react-toastify';
import { useFetch } from "../hooks/useFetch"
import storeAuth from "../context/storeAuth"

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()
    const { setToken, setRol } = storeAuth()

    const { register, handleSubmit, formState: { errors } } = useForm()
    const { fetchDataBackend, loading } = useFetch()

    const loginUser = async (dataForm) => {
        const url = `${import.meta.env.VITE_BACKEND_URL}/login`
        const response = await fetchDataBackend(url, dataForm, "POST")
        if (response) {
            setToken(response.token)
            setRol(response.rol)
            navigate("/dashboard")
        }
    }

    return (
        <div className="flex flex-col sm:flex-row h-screen">

            <ToastContainer />
            <div className="hidden sm:block sm:w-1/2 bg-[url('/images/register.jpg')] bg-cover bg-center"></div>

            <div className="w-full sm:w-1/2 flex justify-center items-center bg-white">

                <div className="w-4/5">

                    <h1 className="text-3xl font-semibold text-center text-gray-500">Bienvenido(a)</h1>

                    <p className="text-gray-400 text-center my-4">Por favor ingresa tus datos</p>

                    <form onSubmit={handleSubmit(loginUser)}>

                        <div className="mb-3">
                            <label className="block text-sm font-semibold mb-1">Correo electrónico</label>
                            <input
                                type="email"
                                placeholder="Ingresa tu correo"
                                className="w-full rounded-md border border-gray-300 focus:ring-1 px-2 py-1 text-gray-500"
                                {...register("email", { required: "El correo es obligatorio" })}

                            />
                            {errors.email && <p className="text-red-800">{errors.email.message}</p>}
                        </div>

                        <div className="mb-3">

                            <label className="block text-sm font-semibold mb-1">Contraseña</label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="************"
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10"

                                    {...register("password", { required: "La contraseña es obligatoria" })}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                                >
                                    {showPassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
                                </button>
                            </div>
                            {errors.password && <p className="text-red-800">{errors.password.message}</p>}
                        </div>

                        <button className="block w-full py-2 text-center bg-gray-500 text-white rounded-xl hover:bg-gray-900 duration-300" disabled={loading}>
                            {loading ? "Iniciando..." : "Iniciar sesión"}
                        </button>

                    </form>

                    <div className="mt-5 text-xs border-b-2 py-4 text-left">
                        <Link to="/forgot" className="underline text-gray-400 hover:text-gray-900">
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </div>

                    <div className="mt-3 flex justify-between text-sm">
                        <Link to="/" className="underline text-gray-400 hover:text-gray-900">Regresar</Link>
                        <Link to="/register" className="py-2 px-5 bg-gray-600 text-white rounded-xl hover:bg-gray-900">Registrarse</Link>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Login;
