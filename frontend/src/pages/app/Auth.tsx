import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ShieldCheck, ArrowRight, Loader2, Mail } from "lucide-react";
import { authService } from "@/lib/api";

type AuthView = "login" | "register" | "verify" | "forgot" | "reset";

const Auth = ({ defaultView = "login" }: { defaultView?: "login" | "register"|"verify" }) => {
const [view, setView] = useState<AuthView>(defaultView);
const [resetMode, setResetMode] = useState(false); // 👈 important
const [isLoading, setIsLoading] = useState(false);
  const [emailForOTP, setEmailForOTP] = useState("");
  const navigate = useNavigate();

  // Form States
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    otp: "",
  });


useEffect(() => {
  const token = localStorage.getItem("consylion_token");
  if (token) {
    navigate("/app/dashboard");
  }
}, []);
  
const handleAuthAction = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    if (view === "register") {
      const res = await authService.register({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
      });

      toast.success("OTP sent to your email");
      setEmailForOTP(formData.email);
      setView("verify");
    }
    else if (view === "verify") {
  if (resetMode) {
    setView("reset"); // 👈 go to password reset
    return;
  }

  const res = await authService.verifyEmail(
    emailForOTP,
    formData.otp
  );

  const { token } = res.data;

  localStorage.setItem("consylion_token", token);

  toast.success("Account verified successfully");
  navigate("/app/dashboard");
}
    else if (view === "forgot") {
  await authService.forgotPassword(formData.email);

  toast.success("OTP sent to your email");
  setEmailForOTP(formData.email);

  setResetMode(true); // 👈 THIS is how we know it's reset flow
  setView("verify");
    }
    else if (view === "reset") {
      await authService.resetPassword(
        emailForOTP,
        formData.otp,
        formData.password
      );

      toast.success("Password updated successfully");

      setResetMode(false);
      setView("login");
}
    else {
      const res = await authService.login({
        email: formData.email,
        password: formData.password,
      });

      const { token } = res.data.data;

      // ✅ Store token
      localStorage.setItem("consylion_token", token);

      toast.success("Welcome back");
      navigate("/app/dashboard");
    }

  } catch (error: any) {
    toast.error(
      error?.response?.data?.message || "Authentication failed"
    );
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="app-shell flex min-h-screen bg-white">
      {/* LEFT SIDE: INSTITUTIONAL IMAGE */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-navy overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1920" 
          alt="Consylion OS Secure Environment" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
        
        <div className="relative z-10 p-20 flex flex-col justify-between w-full">
          <Link to="/" className="font-heading text-xl font-bold text-white tracking-widest uppercase">
            Consylion<span className="text-gold">.</span>
          </Link>
          
          <div className="max-w-md">
            <div className="w-12 h-12 bg-gold flex items-center justify-center text-navy mb-8">
              <ShieldCheck size={24} />
            </div>
            <h2 className="font-heading text-4xl font-bold text-white mb-6 leading-tight">
              Logistics OS™ <br />
              <span className="italic text-gold/90">Institutional Portal.</span>
            </h2>
            <p className="font-body text-white/50 text-sm leading-relaxed">
              Secure access to global shipment telemetry, compliance documentation, 
              and institutional coordination protocols.
            </p>
          </div>

          <div className="flex gap-8">
            <div className="text-white/30 font-body text-[9px] uppercase tracking-widest">AES-256 Encrypted</div>
            <div className="text-white/30 font-body text-[9px] uppercase tracking-widest">MFA Ready</div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: AUTH FORM */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-20 lg:px-32 py-12">
        <div className="max-w-sm w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-10">
                <h1 className="font-heading text-3xl font-bold text-navy mb-3">
                  {view === "login" && "Welcome Back"}
                  {view === "register" && "Create Account"}
                  {view === "verify" && "Verify Email"}
                  {view === "forgot" && "Send Reset Code"}
                  {view === "reset" && "Update Password"}
                </h1>
                <p className="font-body text-charcoal/50 text-sm">
                  {view === "login" && "Enter your credentials to access the OS™."}
                  {view === "register" && "Register your organization to start operations."}
                  {view === "verify" && `Enter the 6-digit code sent to ${emailForOTP}`}
                  
                </p>
              </div>

              <form onSubmit={handleAuthAction} className="space-y-5">
                {view === "register" && (
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold tracking-widest text-navy/70">Full Name</Label>
                    <Input 
                      className="rounded-none border-divider focus:border-gold" 
                      placeholder="John Doe" 
                      required 
                      value={formData.fullName}
                      onChange={e => setFormData({...formData, fullName: e.target.value})}
                    />
                  </div>
                )}

                {(view === "login" || view === "register") && (
                  <>
                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase font-bold tracking-widest text-navy/70">Email Address</Label>
                      <Input 
                        type="email" 
                        className="rounded-none border-divider focus:border-gold" 
                        placeholder="name@organization.com" 
                        required 
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Label className="text-[10px] uppercase font-bold tracking-widest text-navy/70">Password</Label>
                        {view === "login" && <button
                                                type="button"
                                                className="text-[9px] text-gold-dark uppercase font-bold tracking-widest"
                                                onClick={() => setView("forgot")}
                                              >
                                                Forgot?
                                              </button>}
                      </div>
                      <Input 
                        type="password" 
                        className="rounded-none border-divider focus:border-gold" 
                        placeholder="••••••••" 
                        required 
                        value={formData.password}
                        onChange={e => setFormData({...formData, password: e.target.value})}
                      />
                    </div>
                  </>
                )}

                {view === "verify" && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-ivory border border-divider mb-4">
                        <Mail className="text-gold" size={20} />
                      </div>
                      <Label className="text-[10px] uppercase font-bold tracking-[0.3em] text-navy/70 block">
                        Institutional Verification Code
                      </Label>
                    </div>

                    <div className="flex justify-between gap-2 md:gap-4">
                      {[0, 1, 2, 3, 4, 5].map((index) => (
                        <input
                          key={index}
                          id={`otp-${index}`}
                          type="text"
                          maxLength={1}
                          required
                          value={formData.otp[index] || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (!/^\d*$/.test(val)) return; // Only allow numbers

                            const newOtp = formData.otp.split("");
                            newOtp[index] = val;
                            const otpString = newOtp.join("");
                            setFormData({ ...formData, otp: otpString });

                            // Auto-focus next input
                            if (val && index < 5) {
                              const nextInput = document.getElementById(`otp-${index + 1}`);
                              nextInput?.focus();
                            }
                          }}
                          onKeyDown={(e) => {
                            // Move back on backspace if current is empty
                            if (e.key === "Backspace" && !formData.otp[index] && index > 0) {
                              const prevInput = document.getElementById(`otp-${index - 1}`);
                              prevInput?.focus();
                            }
                          }}
                          className="w-full h-14 md:h-16 text-center text-xl font-heading font-bold border border-divider bg-white text-navy focus:border-gold focus:ring-0 rounded-none transition-all outline-none"
                        />
                      ))}
                    </div>

                    <div className="pt-4">
                      <p className="text-[10px] uppercase tracking-widest text-charcoal/40 text-center">
                        Verification window expires in 10:00. <br className="md:hidden" />
                        <button
                          type="button"
                          className="text-gold font-bold ml-1 hover:underline"
                          onClick={() => setView("register")}
                        >
                          Request New Access Code
                        </button>
                      </p>
                    </div>
                  </div>
                )}
                {view === "forgot" && (
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold tracking-widest text-navy/70">
                      Email Address
                    </Label>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>
                )}
                {view === "reset" && (
                  <div className="space-y-4">
                    <Label className="text-[10px] uppercase font-bold tracking-widest text-navy/70">
                      New Password
                    </Label>
                    <Input
                      type="password"
                      required
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                    />
                  </div>
                )}
                <Button disabled={isLoading} className="w-full h-14 rounded-none bg-navy text-white hover:bg-gold hover:text-navy transition-all font-bold uppercase tracking-widest text-[10px]">
                  {isLoading ? <Loader2 className="animate-spin" size={16} /> : (
                    <>
                      {view === "login" && "Sign In to OS™"}
                      {view === "register" && "Initiate Registration"}
                      {view === "verify" && "Complete Verification"}
                      <ArrowRight size={14} className="ml-2" />
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-8 pt-8 border-t border-divider text-center">
                <p className="font-body text-xs text-charcoal/50">
                  {view === "login" ? (
                    <>New to the platform? <button onClick={() => setView("register")} className="text-navy font-bold hover:text-gold transition-colors">Create an account</button></>
                  ) : (
                    <>Already registered? <button onClick={() => setView("login")} className="text-navy font-bold hover:text-gold transition-colors">Sign in here</button></>
                  )}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Auth;