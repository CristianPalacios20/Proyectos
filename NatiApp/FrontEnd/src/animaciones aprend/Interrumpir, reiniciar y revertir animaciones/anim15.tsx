import { useEffect, useRef, useState } from "react";
import { View, Text, Animated, TouchableOpacity } from "react-native";
import { styles } from "../../screens/auth/step1";

export default function TarjetaAnimada() {
  const posicionX = useRef(new Animated.Value(100)).current;

  const opacidad = useRef(new Animated.Value(0)).current;
  const [visible, setVisible] = useState(false);
  const [bloqueado, setBloqueado] = useState(false);

  const animado = useRef(false);

  function alternarTarjeta() {
    // 1: evitar que se inicie otra animación
    if (animado.current) {
      return;
    }

    // 2: Activar el bloquedo inmediatamente
    animado.current = true;
    setBloqueado(true);

    const mostrar = !visible;
    Animated.parallel([
      Animated.timing(posicionX, {
        toValue: visible ? 0 : 100,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.timing(opacidad, {
        toValue: visible ? 1 : 0,
        duration: 1500,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        setVisible(mostrar);
      }
      // 3: liberar el bloqueo al finalizar
      animado.current = false;
      setBloqueado(false);
    });
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 30,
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
        <Text style={{ color: "#FFFFFF", fontSize: 18 }}>Mis aportes</Text>

        <Text style={{ color: "#D1FAE5", marginTop: 8 }}>
          Resumen de NatiApp
        </Text>
      </Animated.View>

      <TouchableOpacity
        onPress={alternarTarjeta}
        disabled={bloqueado}
        activeOpacity={0.7}
        style={{
          backgroundColor: bloqueado ? "#6B7280" : "#111827",
          padding: 16,
          borderRadius: 12,
        }}
      >
        <Text style={{ color: "#FFFFFF" }}>
          {bloqueado
            ? "Animando..."
            : visible
              ? "Ocultar tarjeta"
              : "Mostrar tarjeta"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
