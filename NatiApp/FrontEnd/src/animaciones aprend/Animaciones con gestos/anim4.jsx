import React, { useRef } from "react";
import {
  View,
  Text,
  Animated,
  PanResponder,
  useWindowDimensions,
} from "react-native";

export default function BottomSheet() {
  const { height: alturaPantalla } = useWindowDimensions();
  const altura = useRef(new Animated.Value(200)).current;

  const alturaMaxima = alturaPantalla * 0.95;
  const alturaActual = useRef(200);
  const alturaInicial = useRef(200);

  const posicionSincronizada = useRef(true);
  const ultimoDesplazamiento = useRef(0);
  const soltarPendiente = useRef(false);

  const puntosAnclaje = [100, 500, alturaPantalla * 0.95];

  // Mantener el panel dentro de sus límites
  const limitarPosicion = (valor) => {
    return Math.max(100, Math.min(alturaMaxima, valor));
  };

  // Buscar el punto de anclaje más cercano
  const animarAlAnclaje = () => {
    const puntoDestino = puntosAnclaje.reduce((anterior, actual) => {
      return Math.abs(actual - alturaActual.current) <
        Math.abs(anterior - alturaActual.current)
        ? actual
        : anterior;
    });

    Animated.spring(altura, {
      toValue: puntoDestino,
      stiffness: 180,
      damping: 20,
      mass: 1,
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished) {
        alturaActual.current = puntoDestino;
        alturaInicial.current = puntoDestino;
      }
    });
  };

  const responder = useRef(
    PanResponder.create({
      // Se ejecuta cuando el usuario comienza a tocar el componente
      onStartShouldSetPanResponder: () => true,

      // Se ejecuta cuando el usuario comienza a mover el dedo sobre el componente.
      onMoveShouldSetPanResponder: () => true,

      // Cuando comenzamos a tocar el panel
      onPanResponderGrant: () => {
        posicionSincronizada.current = false;
        ultimoDesplazamiento.current = 0;
        soltarPendiente.current = false;

        altura.stopAnimation((valorActual) => {
          alturaActual.current = valorActual;
          alturaInicial.current = valorActual;

          posicionSincronizada.current = true;

          // Recuperar el desplazamiento acumulado
          const nuevaPosicion = limitarPosicion(
            alturaInicial.current + ultimoDesplazamiento.current,
          );

          altura.setValue(nuevaPosicion);
          alturaActual.current = nuevaPosicion;

          // Si ya se había soltado el dedo, ajustar el panel
          if (soltarPendiente.current) {
            soltarPendiente.current = false;
            animarAlAnclaje();
          }
        });
      },

      // Mientras arrastramos el panel
      onPanResponderMove: (evento, gesto) => {
        const nuevaAltura = limitarPosicion(alturaInicial.current - gesto.dy);

        altura.setValue(nuevaAltura);
        alturaActual.current = nuevaAltura;
      },

      // Cuando soltamos el panel
      onPanResponderRelease: () => {
        if (!posicionSincronizada.current) {
          soltarPendiente.current = true;
          return;
        }

        animarAlAnclaje();
      },
    }),
  ).current;

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <Animated.View
        {...responder.panHandlers}
        style={{
          position: "absolute",
          width: "100%",
          height: altura,
          backgroundColor: "#14532D",
          bottom: 0,
          // transform: [{ translateY: posicionY }],
        }}
      >
        <View
          style={{
            width: "100%",
            padding: 10,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              height: 2,
              backgroundColor: "white",
              width: 50,
              borderRadius: 100,
            }}
          ></View>
        </View>
        {/* <Text style={{ color: "white" }}>Arrástrame</Text> */}
      </Animated.View>
    </View>
  );
}
