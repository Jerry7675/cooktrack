import { COLORS } from "../../utils/constants";
import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  textPrimary: {
    color: COLORS.textPrimary,
    fontFamily: "DMSans_400Regular",
  },
  heading: {
    color: COLORS.textPrimary,
    fontFamily: "Syne_700Bold",
  },
});
