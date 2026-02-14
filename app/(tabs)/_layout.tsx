import React from "react";
import { Tabs } from "expo-router";
import { View, TouchableOpacity, StyleSheet, Text } from "react-native";
import { Feather } from "@expo/vector-icons";
import { COLORS } from "../../utils/constants";
import { useAuthStore } from "../../store/useAuthStore";

function CustomTabBar({ state, descriptors, navigation }: any) {
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);

  const tabs = [
    { name: "index", icon: "home", label: "Home" },
    { name: "calendar", icon: "calendar", label: "Calendar" },
    { name: "wallet", icon: "credit-card", label: "Wallet" }, // Feather does not have 'wallet', use 'credit-card'
    { name: "stats", icon: "bar-chart-2", label: "Stats" },
  ];

  const tabWidth = 100 / tabs.length;

  const [showMenu, setShowMenu] = React.useState(false);

  return (
    <>
      <View style={styles.tabBar}>
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const tab = tabs.find((t) => t.name === route.name);
          if (!tab) return null;
          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };
          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              style={styles.tabButton}
            >
              <View
                style={[
                  styles.tabContent,
                  isFocused && styles.tabContentActive,
                ]}
              >
                <Feather
                  name={tab.icon as any}
                  size={24}
                  color={isFocused ? COLORS.primary : COLORS.textSecondary}
                />
                {isFocused && <Text style={styles.tabLabel}>{tab.label}</Text>}
              </View>
            </TouchableOpacity>
          );
        })}
        {/* Three-bar menu icon */}
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setShowMenu(true)}
        >
          <Feather name="menu" size={28} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>
      {/* Menu Modal */}
      {showMenu && (
        <View style={styles.menuOverlay}>
          <View style={styles.menuModal}>
            <Text style={styles.menuTitle}>Account</Text>
            <Text style={styles.menuLabel}>Name</Text>
            <Text style={styles.menuValue}>
              {user?.user_metadata?.name || user?.email || "-"}
            </Text>
            <Text style={styles.menuLabel}>Email</Text>
            <Text style={styles.menuValue}>{user?.email || "-"}</Text>
            <TouchableOpacity
              style={styles.logoutButton}
              onPress={async () => {
                setShowMenu(false);
                await signOut();
              }}
            >
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setShowMenu(false)}
              style={{ alignItems: "center", marginTop: 12 }}
            >
              <Feather name="x" size={28} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="calendar" options={{ title: "Calendar" }} />
      <Tabs.Screen name="wallet" options={{ title: "Wallet" }} />
      <Tabs.Screen name="stats" options={{ title: "Stats" }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingBottom: 8,
    paddingTop: 8,
    paddingHorizontal: 8,
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  tabContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  tabContentActive: {
    backgroundColor: COLORS.surface2,
  },
  tabLabel: {
    fontSize: 12,
    fontFamily: "Syne_700Bold",
    color: COLORS.primary,
  },
  menuButton: {
    marginLeft: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  menuOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 100,
  },
  menuModal: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 28,
    minWidth: 260,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  menuTitle: {
    fontSize: 20,
    fontFamily: "Syne_700Bold",
    color: COLORS.primary,
    marginBottom: 16,
  },
  menuLabel: {
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: COLORS.textSecondary,
    marginTop: 8,
  },
  menuValue: {
    fontSize: 16,
    fontFamily: "Syne_700Bold",
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  logoutButton: {
    marginTop: 24,
    backgroundColor: COLORS.danger,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 32,
  },
  logoutText: {
    color: "#fff",
    fontFamily: "Syne_700Bold",
    fontSize: 16,
  },
  closeText: {
    color: COLORS.primary,
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    marginTop: 16,
    textDecorationLine: "underline",
  },
});
