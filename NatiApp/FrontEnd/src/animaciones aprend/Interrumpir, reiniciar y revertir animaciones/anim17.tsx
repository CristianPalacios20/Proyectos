
import { useRef, useState } from "react";
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function PanelDesdeAbajo() {
  const [visible, setVisible] = useState(false);

  // El panel comienza desplazado hacia abajo.
  const posicionY = useRef(
    new Animated.Value(320)
  ).current;

  // El panel comienza invisible.
  const opacidad = useRef(
    new Animated.Value(0)
  ).current;

  function abrirPanel() {
    setVisible(true);

    Animated.parallel([
      Animated.spring(posicionY, {
        toValue: 0,
        stiffness: 180,
        damping: 18,
        mass: 1,
        useNativeDriver: true,
      }),

      Animated.timing(opacidad, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();
  }

  function cerrarPanel() {
    Animated.parallel([
      Animated.spring(posicionY, {
        toValue: 320,
        stiffness: 180,
        damping: 18,
        mass: 1,
        useNativeDriver: true,
      }),

      Animated.timing(opacidad, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        setVisible(false);
      }
    });
  }

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>
        Mi NatiApp
      </Text>

      <TouchableOpacity
        style={estilos.botonAbrir}
        onPress={abrirPanel}
        disabled={visible}
      >
        <Text style={estilos.textoBoton}>
          Abrir panel
        </Text>
      </TouchableOpacity>

      <Animated.View
        pointerEvents={visible ? "auto" : "none"}
        style={[
          estilos.panel,
          {
            opacity: opacidad,
            transform: [
              { translateY: posicionY },
            ],
          },
        ]}
      >
        <View style={estilos.indicador} />

        <Text style={estilos.tituloPanel}>
          Resumen de aportes
        </Text>

        <Text style={estilos.descripcion}>
          Consulta tus aportes y movimientos
          de la natillera.
        </Text>

        <TouchableOpacity
          style={estilos.botonCerrar}
          onPress={cerrarPanel}
        >
          <Text style={estilos.textoBoton}>
            Cerrar panel
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F4",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#14532D",
    marginBottom: 24,
  },
  botonAbrir: {
    backgroundColor: "#14532D",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  textoBoton: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 15,
  },
  panel: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    minHeight: 280,
    padding: 24,
    paddingBottom: 36,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    elevation: 12,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  indicador: {
    width: 42,
    height: 5,
    borderRadius: 10,
    backgroundColor: "#D6D3D1",
    alignSelf: "center",
    marginBottom: 24,
  },
  tituloPanel: {
    color: "#14532D",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  descripcion: {
    color: "#57534E",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 24,
  },
  botonCerrar: {
    backgroundColor: "#14532D",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
});
