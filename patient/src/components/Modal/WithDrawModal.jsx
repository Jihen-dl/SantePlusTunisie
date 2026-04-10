import { useState } from "react";
import { motion } from "framer-motion";
import Backdrop from "../Backdrop/index";
import axios from "axios"; // Import axios
import { useFetchData } from "../../hooks/useFetchData";
import { useAuthContext } from "../../hooks/useAuthContext";

const dropIn = {
  hidden: {
    y: "-100vh",
    opacity: 0,
  },
  visible: {
    y: "0",
    opacity: 1,
    transition: {
      duration: 0.1,
      type: "spring",
      damping: 25,
      stiffness: 500,
    },
  },
  exit: {
    y: "100vh",
    opacity: 0,
  },
};

function WithDrawModale({ handleClose, consultationFee }) {
  console.log(consultationFee);
  
  const { auth } = useAuthContext();
  const [selectedPayment, setSelectedPayment] = useState("bank");
  const { data, loading, error } = useFetchData("doctor/leveldata?id=" + auth?.user?._id, [auth]);

  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSelect = (value) => {
    setSelectedPayment(value);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setSubmitError("");
    setSubmitSuccess(false);

    const paymentData = {
      paymentMethod: selectedPayment,
      consultationFee: consultationFee,
      totalAmount: data?.level.serviceCharge + consultationFee, // Example: total fee including consultation
    };

    try {
      // Make the POST request to create a payment for the medical service
      const response = await axios.post(process.env.REACT_APP_API_URL + "doctor/payment", paymentData, {
        headers: {
          Authorization: `Bearer ${JSON.parse(localStorage.getItem("authDoctor"))?.token}`,
        },
        withCredentials: true,
      });
      setSubmitSuccess(true);
      setIsLoading(false);
      handleClose(); // Close modal on success
      console.log(response.data);
    } catch (err) {
      setIsLoading(false);
      setSubmitError(err?.response?.data?.message || "Error processing your payment request.");
      console.error(err);
    }
  };

  return (
    <Backdrop onClick={handleClose}>
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="g0 payment-modal !py-12"
        variants={dropIn}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <div className="df ai-stretch">
          <div className="df-c w-2/3 jc-sb">
            <h1 className="title">Payment for Consultation {data?.level.serviceCharge + consultationFee}</h1>
            <p className="text">
              مرحبًا! لقد حان الوقت لدفع أتعاب الاستشارة الطبية. يرجى اختيار طريقة الدفع المناسبة للتحقق من البيانات لضمان عملية سلسة.
            </p>
            <div className="df justify-center wrap mt-4">
              <label
                htmlFor="payment1"
                className={`df-c payment-label ${selectedPayment === "bank" ? "selected" : ""}`}
              >
                <div className="payment-card !w-44 !h-28">
                <img src="https://c8.alamy.com/comp/HY60CY/hand-gives-money-icon-outline-style-HY60CY.jpg" alt="Icone de paiement en espèces" />
                </div>
                <span className="ta-c font-bold text-sm">Bank transfer</span>
                <input
                  type="radio"
                  name="payment"
                  id="payment1"
                  value="bank"
                  onChange={() => handleSelect("bank")}
                  checked={selectedPayment === "bank"}
                />
              </label>

              <label
                htmlFor="payment3"
                className={`df-c payment-label ${selectedPayment === "cash" ? "selected" : ""}`}
              >
                <div className="payment-card !w-44 !h-28">
                  <img src="https://c8.alamy.com/comp/HY60CY/hand-gives-money-icon-outline-style-HY60CY.jpg" alt="Cash" />
                </div>
                <span className="ta-c font-bold text-sm">Cash</span>
                <input
                  type="radio"
                  name="payment"
                  id="payment3"
                  value="cash"
                  onChange={() => handleSelect("cash")}
                  checked={selectedPayment === "cash"}
                />
              </label>
            </div>
          </div>
          <div className="df-c">
            <h1 className="title">Service Payment</h1>
            <p className="text">
              تهانينا! لقد أكملت جميع الخدمات الطبية بنجاح، كما أنك مستعد لدفع الرسوم المطلوبة.
            </p>
            <div className="total-fee">
              <span className="text-8xl text-indigo-600">${data?.level.serviceCharge + consultationFee}</span>/total fee
            </div>
            <div className="p-4 df-c">
              <div className="df jc-sb border-b">
                <span>{data?.level.serviceCharge}$</span>
                <span>Service Fee</span>
              </div>
              <div className="df jc-sb border-b">
                <span>{consultationFee}$</span>
                <span>Consultation Fee</span>
              </div>
            </div>
            <button className="btn mt-auto" onClick={handleSubmit} disabled={isLoading}>
              {isLoading ? "Processing..." : "Submit Payment"}
            </button>
            {submitError && <p className="text-red-500">{submitError}</p>}
            {submitSuccess && <p className="text-green-500">Payment request submitted successfully!</p>}
          </div>
        </div>
      </motion.div>
    </Backdrop>
  );
}

export default WithDrawModale;
