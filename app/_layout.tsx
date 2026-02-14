import { useEffect } from "react";
import { useFonts } from "expo-font";
import { Syne_700Bold, Syne_400Regular } from "@expo-google-fonts/syne";
import { DMSans_400Regular, DMSans_700Bold } from "@expo-google-fonts/dm-sans";
import { COLORS } from "../utils/constants";
import { StatusBar } from "expo-status-bar";
import { Stack, useRouter, useSegments } from "expo-router";
import { View } from "react-native";
import { useAuthStore } from "../store/useAuthStore";

function useAuthGuard() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const inAuthScreen =
      segments[0] === "login" ||
      segments[0] === "signin" ||
      segments[0] === "reset-password";

    // Defer navigation until after first render to avoid navigation before mounting
    if (!isAuthenticated && !inAuthScreen) {
      setTimeout(() => {
        router.replace("/login");
      }, 0);
    } else if (isAuthenticated && inAuthScreen) {
      setTimeout(() => {
        router.replace("/(tabs)");
      }, 0);
    }
  }, [isAuthenticated, segments]);
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Syne_700Bold,
    Syne_400Regular,
    DMSans_400Regular,
    DMSans_700Bold,
  });

  useAuthGuard();

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: COLORS.background }} />;
  }

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: COLORS.background },
          animation: "fade",
        }}
      >
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="signin" options={{ headerShown: false }} />
        <Stack.Screen name="reset-password" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal/verify-cook"
          options={{
            presentation: "modal",
            animation: "slide_from_bottom",
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="modal/cashout"
          options={{
            presentation: "modal",
            animation: "slide_from_bottom",
            headerShown: false,
          }}
        />
      </Stack>
    </>
  );
}
