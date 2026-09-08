import { useQuery } from "@tanstack/react-query";
import { userService } from "@/lib/api";

export interface CurrentUser {
  id: string;
  email: string;
  role: "CUSTOMER" | "ADMIN";
  phone?: string | null;
  profile?: { fullName: string; companyName?: string | null } | null;
}

export const useCurrentUser = () => {
  const query = useQuery<CurrentUser | null>({
    queryKey: ["me"],
    queryFn: async () => {
      if (!localStorage.getItem("consylion_token")) return null;
      const res = await userService.getProfile();
      return res.data?.data || res.data || null;
    },
    staleTime: 60_000,
    retry: false,
  });

  return {
    user: query.data ?? null,
    isLoading: query.isLoading,
    isAdmin: query.data?.role === "ADMIN",
  };
};
