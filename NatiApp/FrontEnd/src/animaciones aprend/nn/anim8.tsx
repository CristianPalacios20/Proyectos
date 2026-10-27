
import { useEffect, useRef } from "react";
import {
  View,
  Text,
  Animated,
} from "react-native";

export default function MovimientoHorizontal() {
  const posicionX = useRef(
    new Animated.Value(-200)
  ).current;

  useEffect(() => {
    Animated.timing(posicionX, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [posicionX]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Animated.View
        style={{
          backgroundColor: "#14532D",
          padding: 24,
          borderRadius: 16,
          transform: [
            { translateX: posicionX },
          ],
        }}
      >
        <Text style={{ color: "#FFFFFF" }}>
          Mis aportes
        </Text>
      </Animated.View>
    </View>
  );
}
