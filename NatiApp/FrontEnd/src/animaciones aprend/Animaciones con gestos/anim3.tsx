
import React, { useRef } from "react";
import {
  View,
  Text,
  Animated,
  PanResponder,
} from "react-native";

export default function BottomSheet() {
  // Valor que controla el movimiento visual
  const posicionY = useRef(new Animated.Value(200)).current;

  // Referencias para conservar las posiciones
  const posicionActual = useRef(200);
  const posicionInicial = useRef(200);

  // Puntos donde puede detenerse el panel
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
          Math.min(
            400,
            posicionInicial.current + gesto.dy
          )
        );

        posicionY.setValue(nuevaPosicion);
        posicionActual.current = nuevaPosicion;
      },

      onPanResponderRelease: () => {
        const puntoDestino = puntosAnclaje.reduce(
          (anterior, actual) => {
            return Math.abs(actual - posicionActual.current) <
              Math.abs(anterior - posicionActual.current)
              ? actual
              : anterior;
          }
        );

        Animated.spring(posicionY, {
          toValue: puntoDestino,
          useNativeDriver: true,
        }).start(({ finished }) => {
          if (finished) {
            posicionActual.current = puntoDestino;
          }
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
        // borderWidth: 100
      }}
    >
      <Animated.View
        {...responder.panHandlers}
        style={{
            position: "absolute",
          width: "100%",
          height: 100,
          backgroundColor: "#14532D",
          justifyContent: "center",
          alignItems: "center",
        //   bottom: 0,
          transform: [{ translateY: posicionY }],
        }}
      >
        <Text style={{ color: "white" }}>
          Arrástrame
        </Text>
      </Animated.View>
    </View>
  );
}
