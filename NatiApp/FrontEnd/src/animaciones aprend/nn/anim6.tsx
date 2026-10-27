
import { useEffect, useRef } from "react";
import {
  View,
  Text,
  Animated,
} from "react-native";

export default function Anim6() {
  const opacidad = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(1000),

      Animated.timing(opacidad, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacidad]);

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
          borderRadius: 20,
          opacity: opacidad,
        }}
      >
        <Text style={{ color: "#FFFFFF" }}>
          Bienvenido a NatiApp
        </Text>
      </Animated.View>
    </View>
  );
}
