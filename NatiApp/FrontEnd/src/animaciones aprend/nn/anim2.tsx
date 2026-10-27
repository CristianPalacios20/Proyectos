
import { useEffect, useRef } from "react";
import {
  View,
  Text,
  Animated,
  StyleSheet,
} from "react-native";

export default function TarjetaAnimada() {
  const opacidad = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {
    Animated.timing(opacidad, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start();
  }, [opacidad]);

  return (
    <View style={estilos.contenedor}>
      <Animated.View
        style={[
          estilos.tarjeta,
          { opacity: opacidad },
        ]}
      >
        <Text style={estilos.titulo}>
          Mis aportes
        </Text>

        <Text style={estilos.valor}>
          $250.000
        </Text>

        <Text style={estilos.descripcion}>
          Resumen de tus aportes
        </Text>
      </Animated.View>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F4",
  },
  tarjeta: {
    width: 280,
    padding: 24,
    borderRadius: 20,
    backgroundColor: "#14532D",
  },
  titulo: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
  valor: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
    marginVertical: 12,
  },
  descripcion: {
    color: "#D1FAE5",
    fontSize: 14,
  },
});
