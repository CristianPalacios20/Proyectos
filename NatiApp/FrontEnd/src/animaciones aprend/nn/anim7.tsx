import { useEffect, useRef } from "react";
import { View, Text, Animated } from "react-native";

export default function Anim6() {
  const opacidad = useRef(new Animated.Value(0)).current;
  const posicionY = useRef(new Animated.Value(30)).current;
  const escala = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      // Esperar antes de comenzar
      Animated.delay(300),

      // Aparecer y subir simultáneamente
      Animated.parallel([
        Animated.timing(opacidad, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),

        Animated.timing(posicionY, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),

      // Después de aparecer, aumentar de tamaño
      Animated.spring(escala, {
        toValue: 1.05,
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
          //   position: posicionY,
          transform: [{ scale: escala }, { translateY: posicionY }],
        }}
      >
        <Text style={{ color: "#FFFFFF" }}>Bienvenido a NatiApp</Text>
      </Animated.View>
    </View>
  );
}
