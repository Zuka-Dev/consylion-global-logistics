import { useEffect, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { userService } from "@/lib/api";
import { Settings as SettingsIcon, User, Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";

const Settings = () => {
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [profile, setProfile] = useState({ fullName: "", companyName: "", phone: "" });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoadingProfile(true);
      const res = await userService.getProfile();
      const user = res.data?.data || res.data;
      setProfile({
        fullName: user?.profile?.fullName || "",
        companyName: user?.profile?.companyName || "",
        phone: user?.phone || "",
      });
    } catch (err) {
      console.error(err);
      toast.error("Unable to load profile.");
    } finally {
      setLoadingProfile(false);
    }
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await userService.updateProfile(profile);
      toast.success("Profile updated.");
    } catch (err) {
      console.error(err);
      toast.error("Unable to update profile.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (passwordForm.newPassword.length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("New password and confirmation do not match.");
      return;
    }

    setSavingPassword(true);
    try {
      await userService.changePassword(passwordForm.currentPassword, passwordForm.newPassword);
      toast.success("Password updated.");
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Unable to change password.");
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-12 border-b border-divider pb-8">
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold-dark mb-2">Account Configuration</p>
          <h1 className="font-heading text-4xl font-bold text-navy uppercase flex items-center gap-4">
            <SettingsIcon className="text-gold" size={32} /> Settings
          </h1>
        </div>

        {loadingProfile ? (
          <div className="h-40 flex items-center justify-center">
            <Loader2 className="text-gold animate-spin" size={28} />
          </div>
        ) : (
          <div className="space-y-12">
            {/* PROFILE */}
            <form onSubmit={handleProfileSubmit} className="bg-white border border-divider p-8 space-y-8">
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-navy flex items-center gap-2">
                <User size={14} /> Profile Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-[9px] font-bold text-navy/70 uppercase">Full Name</p>
                  <input
                    type="text"
                    value={profile.fullName}
                    onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                    className="bg-transparent border-b-2 border-divider w-full text-sm font-bold py-2 outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-bold text-navy/70 uppercase">Company Name</p>
                  <input
                    type="text"
                    value={profile.companyName}
                    onChange={(e) => setProfile({ ...profile, companyName: e.target.value })}
                    className="bg-transparent border-b-2 border-divider w-full text-sm font-bold py-2 outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-bold text-navy/70 uppercase">Phone</p>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="bg-transparent border-b-2 border-divider w-full text-sm font-bold py-2 outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="bg-navy text-white px-8 py-4 font-heading text-[10px] font-bold uppercase tracking-widest hover:bg-gold hover:text-navy transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {savingProfile && <Loader2 size={14} className="animate-spin" />}
                Save Profile
              </button>
            </form>

            {/* PASSWORD */}
            <form onSubmit={handlePasswordSubmit} className="bg-white border border-divider p-8 space-y-8">
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-navy flex items-center gap-2">
                <Lock size={14} /> Change Password
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <p className="text-[9px] font-bold text-navy/70 uppercase">Current Password</p>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                    className="bg-transparent border-b-2 border-divider w-full text-sm font-bold py-2 outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-bold text-navy/70 uppercase">New Password</p>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    className="bg-transparent border-b-2 border-divider w-full text-sm font-bold py-2 outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-bold text-navy/70 uppercase">Confirm New Password</p>
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    className="bg-transparent border-b-2 border-divider w-full text-sm font-bold py-2 outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingPassword}
                className="bg-navy text-white px-8 py-4 font-heading text-[10px] font-bold uppercase tracking-widest hover:bg-gold hover:text-navy transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {savingPassword && <Loader2 size={14} className="animate-spin" />}
                Update Password
              </button>
            </form>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Settings;
