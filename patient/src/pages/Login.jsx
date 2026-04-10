import { useState } from 'react';
import { Link } from 'react-router-dom';
import apiService from '../api/ApiService';
import { useAuthContext } from '../hooks/useAuthContext';
function Connexion() {
    const { dispatch } = useAuthContext(); // ✅ Utilisation du hook
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,


            
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await apiService.post('patient/login', formData, false);
            if (response?.token) {
                localStorage.setItem('auth', JSON.stringify(response));
                dispatch({ type: 'LOGIN', payload: response });
                setLoading(false);
                setError(null);
            } else {
                throw new Error("Token manquant dans la réponse");
            }
        } catch (err) {
            setLoading(false);
            console.error(err);
            setError(err.error || "Une erreur s'est produite");
        }
    };

    return (
        <section
            className="w-full h-screen flex justify-center items-center bg-cover bg-center"
            style={{ backgroundImage: `url('/src/assets/bg3.png')` }}
        >
            <div className="bg-white/80 rounded-xl shadow-2xl p-8 w-full max-w-md mx-auto">
                <h2 className="text-3xl font-semibold text-center mb-6 underline">Connexion</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email"
                            className={`w-full p-2 border ${error && !loading ? 'border-red-500' : 'border-gray-300'} rounded focus:outline-none focus:ring-2 focus:ring-blue-500`}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Mot de passe</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Mot de passe"
                            className={`w-full p-2 border ${error && !loading ? 'border-red-500' : 'border-gray-300'} rounded focus:outline-none focus:ring-2 focus:ring-blue-500`}
                            required
                        />
                    </div>

                    {error && !loading && (
                        <p className="text-red-500 text-sm">{error}</p>
                    )}
                    {loading && (
                        <p className="text-gray-600 text-sm">Chargement...</p>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition"
                    >
                        Se connecter
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Vous n'avez pas de compte ?{' '}
                    <Link to="/signup" className="text-blue-600 hover:underline">
                        S'inscrire
                    </Link>
                </p>
            </div>
        </section>
    );
}

export default Connexion;
