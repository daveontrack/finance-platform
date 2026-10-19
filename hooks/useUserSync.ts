import { useSupabase } from "@/hooks/useSupabase";
import { useUserStore } from "@/store/userStore";
import { useUser } from "@clerk/expo";
import { useEffect } from "react";

export const useUserSync = () => {
  const { user, isLoaded } = useUser();
  const setCurrency = useUserStore((state) => state.setCurrency);
  const setNeedsOnboarding = useUserStore((state) => state.setNeedsOnboarding);
  const authSupabase = useSupabase();

  useEffect(() => {
    if (!isLoaded || !user) return;

    let isActive = true;

    const syncUser = async () => {
      try {
        const { data: existingUser, error: fetchError } =
          await authSupabase
            .from("users")
            .select("clerk_id, currency")
            .eq("clerk_id", user.id)
            .single();

        if (fetchError && fetchError.code !== "PGRST116") {
          console.error("Error fetching user:", fetchError);
          if (isActive) setNeedsOnboarding(true);
          return;
        }

        if (existingUser && isActive) {
          setCurrency(existingUser.currency ?? "INR");
          setNeedsOnboarding(!existingUser.currency);
          return;
        }

        const email = user.emailAddresses[0].emailAddress;

        const { data: newUser, error: insertError } = await authSupabase
          .from("users")
          .upsert(
            {
              clerk_id: user.id,
              email,
              name: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
              image_url: user.imageUrl,
            },
            { onConflict: "clerk_id", ignoreDuplicates: false }
          )
          .select("currency")
          .single();

        if (insertError) {
          console.error("Error upserting user:", insertError);
          if (isActive) setNeedsOnboarding(true);
          return;
        }

        if (isActive) {
          setCurrency(newUser?.currency ?? "INR");
          setNeedsOnboarding(!newUser?.currency);
        }
      } catch (e) {
        console.error("Unexpected sync error:", e);
        if (isActive) setNeedsOnboarding(true);
      }
    };

    syncUser();

    return () => {
      isActive = false;
    };
  }, [isLoaded, user?.id, user, authSupabase, setCurrency, setNeedsOnboarding]);
};
