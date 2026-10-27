
import { useRef, useState } from "react";
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
} from "react-native";

export default function PanelReversible() {
  const [visible, setVisible] = useState(false);

  // Guarda el destino deseado inmediatamente.
  const mostrarRef = useRef(false);

  // Valores animados.
  const posicionX = useRef(
    new Animated.Value(100)
  ).current;

  const opacidad = useRef(
    new Animated.Value(0)
  ).current;

  // Guarda la animación que está en curso.
  const animacionActual = useRef(null);

  function alternarPanel() {
    // 1. Invertir el destino deseado.
    const mostrar = !mostrarRef.current;
    mostrarRef.current = mostrar;

    // 2. Detener la animación anterior,
    // conservando los valores visuales actuales.
    if (animacionActual.current) {
      animacionActual.current.stop();
    }

    // 3. Crear la nueva animación desde
    // los valores en los que quedó el panel.
    const nuevaAnimacion = Animated.parallel([
      Animated.timing(posicionX, {
        toValue: mostrar ? 0 : 100,
        duration: 500,
        useNativeDriver: true,
      }),

      Animated.timing(opacidad, {
        toValue: mostrar ? 1 : 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]);

    // 4. Guardar y comenzar la nueva animación.
    animacionActual.current = nuevaAnimacion;

    nuevaAnimacion.start(({ finished }) => {
      // Solo la animación que terminó normalmente
      // debe limpiar la referencia compartida.
      if (
        finished &&
        animacionActual.current === nuevaAnimacion
      ) {
        animacionActual.current = null;
      }
    });

    // 5. Actualizar la etiqueta del botón.
    setVisible(mostrar);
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
          width: 240,
          padding: 24,
          borderRadius: 20,
          backgroundColor: "#14532D",
          opacity: opacidad,
          transform: [
            { translateX: posicionX },
          ],
        }}
      >
        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 20,
            fontWeight: "bold",
          }}
        >
          Panel de NatiApp
        </Text>

        <Text
          style={{
            color: "#D1FAE5",
            marginTop: 8,
          }}
        >
          Mis aportes y movimientos
        </Text>
      </Animated.View>

      <TouchableOpacity
        onPress={alternarPanel}
        activeOpacity={0.7}
        style={{
          backgroundColor: "#111827",
          padding: 16,
          borderRadius: 12,
        }}
      >
        <Text style={{ color: "#FFFFFF" }}>
          {visible ? "Cerrar panel" : "Abrir panel"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
