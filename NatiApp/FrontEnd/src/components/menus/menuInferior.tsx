import React from "react";
import { View, TouchableOpacity, Image, Text, StyleSheet } from "react-native";

import { useNavigation, useRoute } from "@react-navigation/native";
import { BlurView } from "expo-blur";

import BarraCurva from "../menus/BarraCurva";

import iconHomeII from "../../assets/icons/iconHome.png";
import iconHomeActiII from "../../assets/icons/iconHomeI.png";

import iconUsersActivo from "../../assets/icons/iconPersonasII.png";
import iconUsersInac from "../../assets/icons/iconPersonas.png";

import iconPrestamoAct from "../../assets/icons/iconprestamoAct.png";
import iconPrestamoInac from "../../assets/icons/iconPrestamoInac.png";

export default function MenuInferior() {
  const navigation = useNavigation<any>();
  const route = useRoute();

  const opcionesMenu = [
    {
      nombre: "Inicio",
      ruta: "Home",
      icono: iconHomeII,
      iconoActivo: iconHomeActiII,
    },
    {
      nombre: "Personas",
      ruta: "Personas",
      icono: iconUsersInac,
      iconoActivo: iconUsersActivo,
    },
    {
      nombre: "Préstamos",
      ruta: "Prestamos",
      icono: iconPrestamoInac,
      iconoActivo: iconPrestamoAct,
    },
  ];

  return (
    <View style={styles.floatingContainer}>
      <BlurView style={styles.menuContainer}>
        {/* <BarraCurva /> */}
        {opcionesMenu.map((opcion) => {
          const activo = route.name === opcion.ruta;

          const contenido = (
            <>
              <Image
                source={activo ? opcion.iconoActivo : opcion.icono}
                style={styles.menuIcon}
              />
              <Text style={styles.menuText}>{opcion.nombre}</Text>
            </>
          );

          return (
            <TouchableOpacity
              key={opcion.ruta}
              onPress={() => navigation.navigate(opcion.ruta)}
              style={[
                styles.menuButton,
                activo && {
                  width: opcion.nombre.length > 6 ? 90 : 66,
                },
              ]}
            >
              {activo ? (
                <View
                  style={[
                    styles.blurButtom,
                    {
                      width: opcion.nombre.length > 6 ? 80 : 66,
                    },
                  ]}
                >
                  {contenido}
                </View>
              ) : (
                contenido
              )}
            </TouchableOpacity>
          );
        })}
      </BlurView>
      {/* <View style={styles.floatingActionContaine}>
        <TouchableOpacity
          style={styles.floatingActionButton}
          onPress={() => {
            alert("hola");
          }}
        >
          <Text style={{ color: "white", fontSize: 20 }}>+</Text>
        </TouchableOpacity>
      </View> */}
    </View>
  );
}
const styles = StyleSheet.create({
  floatingContainer: {
    position: "absolute",
    flexDirection: "row",
    gap: 10,
    bottom: 0,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 15,
    // borderWidth: 1,
  },

  menuContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 60,
    paddingHorizontal: 5,
    paddingVertical: 6,
    borderRadius: 100,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.01)",

    // iOS
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,

    // Android
    elevation: 5,
  },

  menuButton: {
    width: 66,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
  },

  blurButtom: {
    width: 66,
    height: 50,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0, .2)",
  },

  blurActive: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    width: 80,
    padding: 4,
    borderRadius: 100,
  },

  menuIcon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },

  menuText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "black",
  },

  iconAI: {
    width: 60,
    height: 60,
  },

  imageIconAI: {
    width: 60,
    height: 60,
  },

  floatingActionContaine: {
    borderWidth: 1,
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
    backgroundColor: "black",
  },

  floatingActionButton: {
    alignItems: "center",
    justifyContent: "center",
  },
});
