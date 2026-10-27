import { useEffect, useRef } from "react";
import { View, Text, Animated } from "react-native";

export default function MovimientoHorizontal() {
  const posicionX = useRef(new Animated.Value(100)).current;

  const opacidad = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
    Animated.parallel([
      Animated.timing(posicionX, {
        toValue: 0,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.timing(opacidad, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
    ]).start();
//   }, [posicionX]);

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
          opacity: opacidad,
          transform: [{ translateX: posicionX }],
        }}
      >
        <Text style={{ color: "#FFFFFF" }}>Mis aportes</Text>
      </Animated.View>
    </View>
  );
}
