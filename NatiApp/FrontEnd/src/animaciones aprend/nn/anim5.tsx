import { useEffect, useRef } from "react";
import {
  View,
  Text,
  Animated,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function Anim5() {
  const escala = useRef(new Animated.Value(1)).current;
  const opacidad = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(opacidad, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(escala, {
        toValue: 1.15,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(escala, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacidad, escala]);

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
          transform: [{ scale: escala }],
        }}
      >
        <Text style={{ color: "#FFFFFF" }}>NatiApp</Text>
      </Animated.View>
    </View>
  );
}
