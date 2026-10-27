
import { useEffect, useRef } from "react";
import {
  View,
  Text,
  Animated,
} from "react-native";

export default function MovimientoDiagonal() {
  const posicionX = useRef(
    new Animated.Value(-100)
  ).current;

  const posicionY = useRef(
    new Animated.Value(-100)
  ).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(posicionX, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),

      Animated.timing(posicionY, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  }, [posicionX, posicionY]);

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
            { translateY: posicionY },
          ],
        }}
      >
        <Text style={{ color: "#FFFFFF" }}>
          Mi tarjeta
        </Text>
      </Animated.View>
    </View>
  );
}
