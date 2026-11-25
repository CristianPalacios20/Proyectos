
import { useRef } from "react";
import { View, Text, Animated, PanResponder } from "react-native";

export default function ArrastrarElemento() {
  const posicionY = useRef(new Animated.Value(200)).current;

  const posicionActual = useRef(200);
  const posicionInicial = useRef(200);

  const puntosAnclaje = [0, 200, 400];

  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,

      onMoveShouldSetPanResponder: () => true,

      onPanResponderGrant: () => {
        posicionInicial.current = posicionActual.current;
      },

      onPanResponderMove: (evento, gesto) => {
        const nuevaPosicion = Math.max(
          0,
          Math.min(400, posicionInicial.current + gesto.dy)
        );

        posicionY.setValue(nuevaPosicion);
        posicionActual.current = nuevaPosicion;
      },

      onPanResponderRelease: () => {
        Animated.spring(posicionY, {
          toValue: 0,
          useNativeDriver: true,
        }).start(() => {
          posicionActual.current = 0;
        });
      },
    })
  ).current;

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Animated.View
        {...responder.panHandlers}
        style={{
          width: 120,
          height: 120,
          backgroundColor: "#14532D",
          borderRadius: 20,
          justifyContent: "center",
          alignItems: "center",
          transform: [{ translateY: posicionY }],
        }}
      >
        <Text style={{ color: "white" }}>Arrástrame</Text>
      </Animated.View>
    </View>
  );
}
