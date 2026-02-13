import { Tabs } from "expo-router";
import { View, TouchableOpacity, StyleSheet, Text } from "react-native";
import { Feather } from "@expo/vector-icons";
import { COLORS } from "../../utils/constants";
import { useHaptic } from "../../hooks/useHaptic";

function CustomTabBar({ state, descriptors, navigation }: any) {
  const haptic = useHaptic();

  const tabs = [
    { name: "index", icon: "home", label: "Home" },
    { name: "calendar", icon: "calendar", label: "Calendar" },
    { name: "wallet", icon: "wallet", label: "Wallet" },
    { name: "stats", icon: "bar-chart-2", label: "Stats" },
  ];

  const tabWidth = 100 / tabs.length;

  return (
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
            haptic.light();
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
              style={[styles.tabContent, isFocused && styles.tabContentActive]}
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
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: "Calendar",
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          title: "Wallet",
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: "Stats",
        }}
      />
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
});
