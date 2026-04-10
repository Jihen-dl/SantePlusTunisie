import { useState, useEffect } from "react";
import {FaEnvelope, FaPhone, FaUser } from "react-icons/fa";
import { useAuthContext } from "../hooks/useAuthContext";
import apiService from "../api/ApiService";
import { toast, ToastContainer } from 'react-toastify';
import { motion } from 'framer-motion';
import { BiCheck } from 'react-icons/bi';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa6';
import { GoVerified } from 'react-icons/go';

const UserProfileForm = () => {
  const { auth, dispatch } = useAuthContext(); 
  const [currentPassword, setCurrentPassword] = useState('');
    
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [strength, setStrength] = useState([false, false, false, false]);
    const [filledBars, setFilledBars] = useState(0);
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
      const handleCurrentPasswordChange = (e) => {
        setCurrentPassword(e.target.value);
    };

    const handleNewPasswordChange = (e) => {
        const password = e.target.value;
        setNewPassword(password);
        checkPasswordStrength(password);
    };

    const handleConfirmPasswordChange = (e) => {
        setConfirmPassword(e.target.value);
    };

    const checkPasswordStrength = (password) => {
        const newStrength = [
            password.length >= 10,                       // الحد الأدنى لطول 6 أحرف
            /[a-z]/.test(password),                     // على الأقل حرف صغير واحد
            /\d/.test(password),                        // على الأقل رقم واحد
            /[^A-Za-z0-9]/.test(password),             // على الأقل رمز خاص واحد
        ];
        
        // حساب عدد القواعد التي تم استيفاؤها
        const fulfilledCount = newStrength.filter(Boolean).length;
        
        setStrength(newStrength);
        setFilledBars(fulfilledCount); // تعيين عدد الأشرطة المملوءة
    };

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",



    
    password: "",
    confirmPassword: "",
    profileImage: null,
    governorate: "",
  });






  const [showPassword, setShowPassword] = useState(false);

  // Charger les infos de l'utilisateur dans le formulaire
  useEffect(() => {
    if (auth && auth.user) {
      setFormData({
        firstName: auth.user.firstName || "",
        lastName: auth.user.lastName || "",
        email: auth.user.email || "",
        phone: auth.user.phone || "",
        password: "",
        confirmPassword: "",
      });
    }
  }, [auth]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });


  const handleSubmit = async (e) => {
    e.preventDefault();


    const updatedData = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
    };

    try {
      const response = await apiService.put("patient/edit", auth.user._id, updatedData, true, true);
        if (response.success) {
          dispatch({ type: "LOGIN", payload: {...auth,user:response.data} });
          localStorage.setItem("auth", JSON.stringify({...auth,user:response.data}));
          toast.success("vos données sont eregistrés!");
        }
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };
  const handleSubmitPw = async () => {

    try {
      const response = await apiService.put("patient/password", auth.user._id, {newPassword :newPassword,oldPassword: currentPassword}, true, true);
        if (response.success) {

          toast.success("mot de passe eregistré!");
        }
      } catch (error) {
      toast.error("error");
      console.error("Error updating profile:", error);
    }
  };

  return (
    <div className=" bg-gray-100 justify-center px-4 py-10">
      <ToastContainer />
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-6xl bg-white rounded-3xl  flex flex-col md:flex-row overflow-hidden"
      >
        {/* Left: Form */}
        <div className="w-full md:w-2/3 p-10">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">Modifier le profil</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-lg font-medium text-gray-600 mb-1">Prénom</label>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-600 mb-1">Nom</label>
              <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-lg font-medium text-gray-600 mb-1">Email</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-lg font-medium text-gray-600 mb-1">Téléphone</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>



        
          </div>

          <div className="text-center mt-8">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-10 rounded-xl shadow transition-all"
            >
              Enregistrer
            </button>
          </div>
        </div>

        {/* Right: Profile Card */}
        <div className="w-full md:w-1/3 bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex flex-col items-center justify-center p-10">
      

          <div className="w-full space-y-3">
            <div className="flex items-center gap-3">
              <FaUser />
              <span>{formData.firstName} {formData.lastName}</span>
            </div>
            <div className="flex items-center gap-3">
              <FaEnvelope />
              <span>{formData.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <FaPhone />
              <span>{formData.phone}</span>
            </div>
         
          </div>
        </div>
      </form>
       <div className="flex flex-col bg-white p-8 gap-9 mt-10">
            {/* Current Password Field */}
            <div className="flex flex-col w-full">
                <div className="flex flex-col relative">
                    <label htmlFor="current-password" className="text-lg font-medium text-gray-900 mb-2">
                        Mot de passe actuel
                    </label>
                    <input
                        id="current-password"
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={handleCurrentPasswordChange}
                        placeholder="Entrez le mot de passe actuel"
                        className="w-full p-2 border border-gray-300 rounded-md pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div 
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)} 
                        className="absolute right-3 top-9 cursor-pointer text-gray-500 hover:text-gray-700 transition-colors"
                    >
                        {showCurrentPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                    </div>
                </div>
            </div>

            {/* New Password Field with Strength Indicator */}
            <div className="flex flex-col gap-4">
                <div className="flex flex-col w-full">
                    <div className="flex flex-col relative">
                        <label htmlFor="new-password" className="text-lg font-medium text-gray-900 mb-2">
                            Nouveau mot de passe
                        </label>
                        <input
                            id="new-password"
                            type={showNewPassword ? 'text' : 'password'}
                            value={newPassword}
                            onChange={handleNewPasswordChange}
                            placeholder="Entrez le nouveau mot de passe"
                            className="w-full p-2 border border-gray-300 rounded-md pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <div 
                            onClick={() => setShowNewPassword(!showNewPassword)} 
                            className="absolute right-3 top-9 cursor-pointer text-gray-500 hover:text-gray-700 transition-colors"
                        >
                            {showNewPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </div>
                    </div>
                </div>

                {/* Password Strength Progress Bar */}
                <div className="flex w-full justify-between items-center">
                    <div className="flex gap-1 flex-1 mr-4">
                        {[...Array(4)].map((_, index) => {
                            let barColor = 'bg-gray-300';
                            if (index < filledBars) {
                                if (index === 0) barColor = 'bg-yellow-200';
                                else if (index === 1) barColor = 'bg-yellow-300';
                                else if (index === 2) barColor = 'bg-yellow-400';
                                else if (index === 3) barColor = 'bg-yellow-500';
                            }
                            return (
                                <div
                                    key={index}
                                    className={`h-2 rounded-md flex-1 ${barColor} transition-all duration-300 mx-1`}
                                />
                            );
                        })}
                    </div>
                    {filledBars === 4 && (
                        <BiCheck className="text-2xl text-green-500" />
                    )}
                </div>

                {/* Password Requirements */}
                <div className="flex flex-col space-y-1">
                    <div className={`flex justify-between items-center ${strength[0] ? 'text-green-600' : 'text-gray-600'}`}>
                        <span>Minimum 6 caractères</span>
                        {strength[0] && <GoVerified className="text-green-500" />}
                    </div>
                    <div className={`flex justify-between items-center ${strength[1] ? 'text-green-600' : 'text-gray-600'}`}>
                        <span>Au moins une lettre minuscule</span>
                        {strength[1] && <GoVerified className="text-green-500" />}
                    </div>
                    <div className={`flex justify-between items-center ${strength[2] ? 'text-green-600' : 'text-gray-600'}`}>
                        <span>Au moins un chiffre</span>
                        {strength[2] && <GoVerified className="text-green-500" />}
                    </div>
                    <div className={`flex justify-between items-center ${strength[3] ? 'text-green-600' : 'text-gray-600'}`}>
                        <span>Au moins un symbole spécial</span>
                        {strength[3] && <GoVerified className="text-green-500" />}
                    </div>
                </div>
            </div>

            {/* Confirm Password Field */}
            <div className="flex flex-col w-full">
                <div className="flex flex-col relative">
                    <label htmlFor="confirm-password" className="text-lg font-medium text-gray-900 mb-2">
                        Confirmer le nouveau mot de passe
                    </label>
                    <input
                        id="confirm-password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={handleConfirmPasswordChange}
                        placeholder="Entrez le nouveau mot de passe"
                        className="w-full p-2 border border-gray-300 rounded-md pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div 
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                        className="absolute right-3 top-9 cursor-pointer text-gray-500 hover:text-gray-700 transition-colors"
                    >
                        {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            {strength.filter((item) => item === true).length === 4 && newPassword === confirmPassword && (
                <div className="flex sm:flex-col sm:w-full gap-4 ml-auto">
               
                    <motion.button
                        className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors sm:w-full sm:justify-center flex items-center justify-center"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSubmitPw}
                    >
                        Confirmer
                    </motion.button>
                </div>
            )}
        </div>

    </div>
  );
};

export default UserProfileForm;
