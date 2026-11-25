import { useRef } from "react";
import { View, Text, Animated, TouchableOpacity } from "react-native";

export default function AnimacionInterpolada() {
  const animacion = useRef(new Animated.Value(0)).current;

  // Convertimos el valor animado en una escala.
  const escala = animacion.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.3],
  });

  // Convertimos el valor animado en un desplazamiento.
  const posicionY = animacion.interpolate({
    inputRange: [0, 1],
    outputRange: [100, 0],
  });

  const rotacion = animacion.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

  function iniciarAnimacion() {
    animacion.setValue(0);

    Animated.timing(animacion, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Animated.View
        style={{
          transform: [
            { scale: escala },
            { translateY: posicionY },
            { rotate: rotacion },
          ],
          //   transform: [{ rotate: posicionY }],
          backgroundColor: "#14532D",
          padding: 25,
          borderRadius: 15,
        }}
      >
        <Text style={{ color: "white" }}>¡Hola!</Text>
      </Animated.View>

      <TouchableOpacity onPress={iniciarAnimacion} style={{ marginTop: 50 }}>
        <Text>Iniciar animación</Text>
      </TouchableOpacity>
    </View>
  );
}
