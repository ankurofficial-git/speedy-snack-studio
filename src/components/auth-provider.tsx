import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate, useRouter } from "@tanstack/react-router";

import { supabase } from "@/integrations/supabase/client";

type AuthContextValue = {
  user: User | null;
  displayName: string | null;
  isReady: boolean;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const router = useRouter();

  const syncUser = useCallback(async (nextUser: User | null, active: () => boolean) => {
    setUser(nextUser);
    if (!nextUser) {
      setDisplayName(null);
      if (active()) setIsReady(true);
      return;
    }

    const { data } = await supabase
      .from("profiles")
      .select("display_name")
      .eq("id", nextUser.id)
      .maybeSingle();

    if (active()) {
      setDisplayName(data?.display_name || null);
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    const isMounted = () => mounted;

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "INITIAL_SESSION") {
        queueMicrotask(() => {
          void supabase.auth.getUser().then(({ data: userData, error }) => {
            if (mounted) void syncUser(error ? null : userData.user, isMounted);
          });
        });
        return;
      }

      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;

      if (event === "SIGNED_OUT") {
        setUser(null);
        setDisplayName(null);
        router.invalidate();
        return;
      }

      if (mounted) void syncUser(session?.user ?? null, isMounted);
      router.invalidate();
      void queryClient.invalidateQueries();
    });

    void supabase.auth.getUser().then(({ data: userData, error }) => {
      if (mounted) void syncUser(error ? null : userData.user, isMounted);
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, [queryClient, router, syncUser]);

  const signOut = useCallback(async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    await navigate({ to: "/auth", replace: true });
  }, [navigate, queryClient]);

  const value = useMemo(
    () => ({ user, displayName, isReady, signOut }),
    [user, displayName, isReady, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used within AuthProvider");
  return value;
}