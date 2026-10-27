import { useEffect, useRef } from "react";
import {
  View,
  Text,
  Animated,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function Anim4() {
  const opacidad = useRef(new Animated.Value(0)).current;
  const posicionY = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacidad, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(posicionY, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacidad, posicionY]);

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
          transform: [{ translateY: posicionY }],
        }}
      >
        <Text style={{ color: "#FFFFFF" }}>Mis aportes</Text>

        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 28,
            fontWeight: "bold",
          }}
        >
          $250.000
        </Text>
      </Animated.View>
    </View>
  );
}
