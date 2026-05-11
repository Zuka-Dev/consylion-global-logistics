import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ShieldCheck, ArrowRight, Loader2, Mail } from "lucide-react";

type AuthView = "login" | "register" | "verify";

const Auth = ({ defaultView = "login" }: { defaultView?: "login" | "register" }) => {
  const [view, setView] = useState<AuthView>(defaultView);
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

  const handleAuthAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (view === "register") {
        // Mocking your backend: initiateRegister
        toast.success("OTP sent to your email");
        setEmailForOTP(formData.email);
        setView("verify");
      } else if (view === "verify") {
        // Mocking your backend: verifyOTPAndRegister
        toast.success("Account verified successfully");
        navigate("/app/dashboard"); // Or wherever your internal OS starts
      } else {
        // Mocking your backend: loginUser
        toast.success("Welcome back");
        navigate("/app/dashboard");
      }
    } catch (error) {
      toast.error("Authentication failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-white">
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
                    <Label className="text-[10px] uppercase font-bold tracking-widest text-navy/40">Full Name</Label>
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
                      <Label className="text-[10px] uppercase font-bold tracking-widest text-navy/40">Email Address</Label>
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
                        <Label className="text-[10px] uppercase font-bold tracking-widest text-navy/40">Password</Label>
                        {view === "login" && <button type="button" className="text-[9px] text-gold uppercase font-bold tracking-widest">Forgot?</button>}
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
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold tracking-widest text-navy/40">Verification Code</Label>
                    <div className="relative">
                      <Input 
                        className="rounded-none border-divider focus:border-gold tracking-[1em] text-center text-lg font-bold" 
                        maxLength={6} 
                        placeholder="000000"
                        required
                        value={formData.otp}
                        onChange={e => setFormData({...formData, otp: e.target.value})}
                      />
                      <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-navy/20" size={18} />
                    </div>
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