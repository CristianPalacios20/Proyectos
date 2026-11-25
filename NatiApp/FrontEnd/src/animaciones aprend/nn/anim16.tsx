import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { BlurView } from "expo-blur";

const opcionesMenu = [
  {
    id: "inicio",
    icono: "⌂",
    nombre: "Inicio",
  },
  {
    id: "personas",
    icono: "♙",
    nombre: "Personas",
  },
  {
    id: "pagos",
    icono: "$",
    nombre: "Pagos",
  },
  {
    id: "reportes",
    icono: "▤",
    nombre: "Reportes",
  },
];

export default function GlassySidebar() {
  const [opcionActiva, setOpcionActiva] = useState("inicio");

  return (
    <View style={styles.sidebarExterior}>

      <BlurView
        intensity={80}
        tint="dark"
        style={styles.sidebar}
      >

        {/* Reflejo superior */}
        <View style={styles.reflejoSuperior} />

        {/* Opciones del menú */}
        <View style={styles.menuContainer}>
          {opcionesMenu.map((opcion) => {
            const activo = opcionActiva === opcion.id;

            return (
              <TouchableOpacity
                key={opcion.id}
                style={[
                  styles.menuItem,
                  activo && styles.menuItemActivo,
                ]}
                onPress={() => setOpcionActiva(opcion.id)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.icono,
                    activo && styles.iconoActivo,
                  ]}
                >
                  {opcion.icono}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebarExterior: {
    borderRadius: 35,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 15,
  },

  sidebar: {
    width: 75,
    paddingVertical: 15,
    borderRadius: 35,
    overflow: "hidden",

    backgroundColor: "rgba(255,255,255,0.08)",
  },

  reflejoSuperior: {
    position: "absolute",
    top: 0,
    left: 10,
    right: 10,

    height: 1,
    backgroundColor: "rgba(255,255,255,0.35)",
  },

  menuContainer: {
    alignItems: "center",
    gap: 12,
  },

  menuItem: {
    width: 48,
    height: 48,
    borderRadius: 18,

    justifyContent: "center",
    alignItems: "center",
  },

  menuItemActivo: {
    backgroundColor: "rgba(255,255,255,0.16)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },

  icono: {
    fontSize: 23,
    color: "rgba(255,255,255,0.65)",
  },

  iconoActivo: {
    color: "#FFFFFF",
  },
});