import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiArrowRight, FiArrowLeft, FiSmartphone, FiMail } from "react-icons/fi";
import { PiStarFourFill } from "react-icons/pi";
import { useNavigate } from "react-router-dom";

const LOGIN_STAGE = {
  EMAIL_INPUT: 'EMAIL_INPUT', // Changed from MOBILE_INPUT
  OTP_INPUT: 'OTP_INPUT',
  PROFILE_INPUT: 'PROFILE_INPUT' 
};

const PROGRESS_STAGES = [
  { id: LOGIN_STAGE.EMAIL_INPUT, step: 1 },
  { id: 'divider-1' },
  { id: LOGIN_STAGE.OTP_INPUT, step: 2 },
  { id: 'divider-2' },
  { id: LOGIN_STAGE.PROFILE_INPUT, step: 3 }
];

export default function LoginPage() {
  const navigate = useNavigate();

  const [loginStage, setLoginStage] = useState(LOGIN_STAGE.EMAIL_INPUT);
  const [animate, setAnimate] = useState(false);
  const [showPage, setShowPage] = useState(false);
  const [hideIntro, setHideIntro] = useState(false);

  // Form States
  const [loginEmail, setLoginEmail] = useState(''); // Stage 1 input
  const [otp, setOtp] = useState(['', '', '', '']);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState(''); // Stage 3 input

  const [toastMessage, setToastMessage] = useState(null);
  
  const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  let toastTimer = useRef(null);

  useEffect(() => {
    const t1 = setTimeout(() => setAnimate(true), 400);
    const t2 = setTimeout(() => setShowPage(true), 2200);
    const t3 = setTimeout(() => setHideIntro(true), 4300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMessage(null), 3000);
  };

  // --- Handlers ---

  const handleClose = (e) => {
    e.preventDefault();
    setShowPage(false);
    setTimeout(() => {
      navigate(-1);
    }, 700); 
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginEmail.includes('@')) {
      return showToast("Please enter a valid email address.");
    }
    setLoginStage(LOGIN_STAGE.OTP_INPUT);
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 3) {
      otpRefs[index + 1].current.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs[index - 1].current.focus();
    }
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length < 4) {
      return showToast("Please enter the complete 4-digit OTP.");
    }
    setLoginStage(LOGIN_STAGE.PROFILE_INPUT);
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      return showToast("Please enter your full name.");
    }
    if (!mobile || mobile.length < 10) {
      return showToast("Please enter a valid 10-digit mobile number.");
    }
    showToast("Profile verified successfully!");
  };

  return (
    <div className="relative overflow-hidden min-h-[100dvh] bg-black">
      
      <style>{`
        h1, h2, h3, p, span, div, section, button { caret-color: transparent; }
        input, textarea { caret-color: auto; }
      `}</style>

      {/* ================= CUSTOM TOAST ================= */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 20, x: "-50%" }}
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed top-0 left-1/2 z-[200] bg-[#140b04] border border-[#c9a84c] text-[#c9a84c] px-6 py-3 shadow-2xl flex items-center justify-center min-w-[280px]"
          >
            <p className="text-[13px] tracking-[1px] font-medium m-0 text-center w-full">{toastMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= INTRO OVERLAY ================= */}
      {!hideIntro && (
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#120904] transition-all duration-[2200ms] ease-[cubic-bezier(0.19,1,0.22,1)] ${
            showPage ? "scale-[14] opacity-0" : "scale-100 opacity-100"
          }`}
          style={{ transformOrigin: "center" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#140904] via-[#0f0804] to-[#1b1208]"></div>
          <div className="absolute top-[-100px] left-[-100px] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-yellow-500/10 blur-3xl rounded-full"></div>
          <div className="absolute bottom-[-100px] right-[-100px] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-yellow-400/10 blur-3xl rounded-full"></div>

          <div className="relative flex items-center justify-center">
            <h1
              className={`absolute text-white font-bold tracking-[6px] md:tracking-[8px] transition-all duration-[1800ms] delay-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                animate ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
              style={{ fontFamily: '"Playfair Display", serif', fontSize: "clamp(50px, 10vw, 88px)" }}
            >
              ASHOK
            </h1>

            <div
              className={`absolute text-[#d4af37] transition-all duration-[2200ms] ease-[cubic-bezier(0.19,1,0.22,1)] ${
                animate ? "translate-x-[150px] md:translate-x-[260px] translate-y-0 opacity-100" : "translate-x-0 translate-y-[250px] opacity-0"
              }`}
              style={{ fontSize: "clamp(50px, 10vw, 92px)", filter: "drop-shadow(0 0 15px rgba(212,175,55,0.45))" }}
            >
              <PiStarFourFill />
            </div>
          </div>
        </div>
      )}

      {/* ================= LOGIN PAGE ================= */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={showPage ? { scale: 1, opacity: 1 } : { scale: 1.1, opacity: 0 }}
        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        className="min-h-[100dvh] w-full flex items-center justify-center bg-cover bg-center overflow-hidden relative p-4"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"></div>

        <motion.div
          key={loginStage}
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-[455px] bg-[#f8f6f2] p-8 md:px-[42px] md:py-[34px] shadow-2xl rounded-sm"
        >
          <button 
            type="button"
            onClick={handleClose} 
            className="absolute top-4 right-4 text-[#c9a84c] text-2xl hover:rotate-90 hover:text-black transition-all duration-300"
          >
            <FiX />
          </button>

          {/* Logo Section */}
          <div className="text-center flex flex-col items-center">
            <div className="relative inline-flex items-center justify-center">
              <h1
                className="text-[32px] md:text-[42px] font-bold tracking-[4px] text-[#140b04]"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                ASHOK
              </h1>
              <span className="absolute -right-7 md:-right-9 top-1/2 -translate-y-1/2 text-[#c9a84c] text-[20px] md:text-[26px]">
                <PiStarFourFill />
              </span>
            </div>
            
            <p className="mt-2 text-[13px] md:text-[14px] text-[#bc9446]">
              {loginStage === LOGIN_STAGE.PROFILE_INPUT ? "Almost there! Let's get to know you." : "Login now to avail best offers!"}
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-2 md:gap-3 mt-6 md:mt-7">
            {PROGRESS_STAGES.map((stage) => {
              if (stage.id.includes('divider')) {
                const isDivider1Active = stage.id === 'divider-1' && (loginStage === LOGIN_STAGE.OTP_INPUT || loginStage === LOGIN_STAGE.PROFILE_INPUT);
                const isDivider2Active = stage.id === 'divider-2' && loginStage === LOGIN_STAGE.PROFILE_INPUT;
                
                return (
                  <div key={stage.id} className={`w-[25px] md:w-[32px] h-[1px] transition-colors duration-500 ${isDivider1Active || isDivider2Active ? 'bg-[#c9a84c]' : 'bg-[#eadfc9]'}`} />
                );
              }
              
              const dotActive = loginStage === stage.id;
              const dotCompleted = PROGRESS_STAGES.findIndex((s) => s.id === loginStage) > PROGRESS_STAGES.findIndex((s) => s.id === stage.id);
              
              if (dotActive || dotCompleted) {
                return (
                  <div key={stage.id} className="w-[12px] h-[12px] md:w-[14px] md:h-[14px] bg-[#c9a84c] rounded-full transition-all duration-300 shadow-[0_0_8px_rgba(201,168,76,0.5)]" />
                );
              }
              
              return (
                <div key={stage.id} className="w-[12px] h-[12px] md:w-[14px] md:h-[14px] border-[1.5px] border-[#eadfc9] rounded-full bg-transparent transition-all duration-300" />
              );
            })}
          </div>

          {/* ================= STAGE 1: EMAIL INPUT ================= */}
          {loginStage === LOGIN_STAGE.EMAIL_INPUT && (
            <>
              <h2
                className="text-center text-[24px] md:text-[31px] text-[#140b04] mt-6 md:mt-8 font-semibold"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Enter Email Address
              </h2>

              <form className="mt-6 md:mt-8" onSubmit={handleEmailSubmit}>
                <label className="block text-[11px] md:text-[12px] tracking-[4px] uppercase text-[#6f5a35] font-semibold mb-3">
                  Email Address
                </label>

                <div className="flex h-[48px] md:h-[52px] border border-[#e4d9c1] overflow-hidden bg-[#fcfaf6] focus-within:border-[#c9a84c] transition-colors">
                  <div className="w-[50px] md:w-[60px] bg-[#140b04] flex items-center justify-center text-[#d4af37] text-[16px] md:text-[18px] font-bold">
                    <FiMail />
                  </div>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="flex-1 px-3 md:px-4 text-[14px] md:text-[15px] text-[#140b04] placeholder:text-[#b8b8b8] outline-none bg-transparent"
                  />
                </div>

                <div className="flex items-center gap-3 mt-4 md:mt-5">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-[14px] h-[14px] md:w-[16px] md:h-[16px] accent-[#c9a84c] cursor-pointer"
                  />
                  <p className="text-[13px] md:text-[14px] text-[#5d5448]">
                    Notify me with offers & updates
                  </p>
                </div>

                <button
                  type="submit"
                  className="group flex items-center justify-center gap-3 w-full h-[48px] md:h-[54px] bg-[#140b04] text-white text-[14px] md:text-[16px] tracking-[3px] md:tracking-[4px] font-semibold mt-6 md:mt-7 hover:bg-[#c9a84c] hover:text-black transition-all duration-300"
                >
                  SEND OTP
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </>
          )}

          {/* ================= STAGE 2: OTP INPUT ================= */}
          {loginStage === LOGIN_STAGE.OTP_INPUT && (
            <>
              <button 
                type="button"
                onClick={() => setLoginStage(LOGIN_STAGE.EMAIL_INPUT)}
                className="absolute top-4 left-4 text-[#bc9446] text-xl hover:text-black transition-colors"
              >
                <FiArrowLeft />
              </button>

              <h2
                className="text-center text-[24px] md:text-[31px] text-[#140b04] mt-6 md:mt-8 font-semibold"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Enter OTP
              </h2>

              <p className="text-center text-[13px] text-[#9f927c] mt-2 mb-6">
                Enter the code sent to {loginEmail || "name@example.com"}
              </p>

              <form className="mt-8" onSubmit={handleOtpSubmit}>
                <div className="flex gap-3 justify-center mb-6">
                  {otp.map((value, index) => (
                    <input 
                      key={index} 
                      ref={otpRefs[index]}
                      type="text" 
                      maxLength={1} 
                      value={value}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      className="w-[45px] h-[45px] border border-[#e4d9c1] bg-white text-center text-[18px] text-[#140b04] focus:border-[#c9a84c] outline-none transition-colors shadow-sm" 
                    />
                  ))}
                </div>

                <p className="text-center text-[13px] text-[#bc9446] mb-8 cursor-pointer hover:text-[#140b04] transition-colors">
                  Resend OTP in 24 seconds
                </p>

                <button
                  type="submit"
                  className="group flex items-center justify-center gap-3 w-full h-[48px] md:h-[54px] bg-[#140b04] text-white text-[14px] md:text-[16px] tracking-[3px] md:tracking-[4px] font-semibold hover:bg-[#c9a84c] hover:text-black transition-all duration-300"
                >
                  CONFIRM
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </>
          )}

          {/* ================= STAGE 3: PROFILE INFO ================= */}
          {loginStage === LOGIN_STAGE.PROFILE_INPUT && (
            <>
              <button 
                type="button"
                onClick={() => setLoginStage(LOGIN_STAGE.OTP_INPUT)}
                className="absolute top-4 left-4 text-[#bc9446] text-xl hover:text-black transition-colors"
              >
                <FiArrowLeft />
              </button>

              <h2
                className="text-center text-[24px] md:text-[31px] text-[#140b04] mt-6 md:mt-8 font-semibold"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Complete Profile
              </h2>

              <form className="mt-8" onSubmit={handleProfileSubmit}>
                
                {/* Full Name */}
                <label className="block text-[11px] md:text-[12px] tracking-[4px] uppercase text-[#6f5a35] font-semibold mb-2">
                  Full Name
                </label>
                <div className="flex h-[48px] md:h-[52px] border border-[#e4d9c1] bg-[#fcfaf6] focus-within:border-[#c9a84c] transition-colors mb-5">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="flex-1 px-4 text-[14px] md:text-[15px] text-[#140b04] placeholder:text-[#b8b8b8] outline-none bg-transparent"
                  />
                </div>

                {/* Mobile Number - Clean input */}
                <label className="block text-[11px] md:text-[12px] tracking-[4px] uppercase text-[#6f5a35] font-semibold mb-2">
                  Mobile Number
                </label>
                <div className="flex h-[48px] md:h-[52px] border border-[#e4d9c1] bg-[#fcfaf6] focus-within:border-[#c9a84c] transition-colors mb-5">
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="10-digit number"
                    className="flex-1 px-4 text-[14px] md:text-[15px] text-[#140b04] placeholder:text-[#b8b8b8] outline-none bg-transparent"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex items-center justify-center gap-3 w-full h-[48px] md:h-[54px] bg-[#140b04] text-white text-[14px] md:text-[16px] tracking-[3px] md:tracking-[4px] font-semibold mt-6 md:mt-7 hover:bg-[#c9a84c] hover:text-black transition-all duration-300"
                >
                  SAVE DETAILS
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </>
          )}

          <p className="text-center text-[10px] md:text-[11px] text-[#9f927c] mt-5 md:mt-6 leading-4 md:leading-5 px-2">
            I accept that I have read & understood your{" "}
            <span className="text-[#c9a84c] underline cursor-pointer hover:text-[#140b04] transition-colors">
              Privacy Policy and T&Cs.
            </span>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}