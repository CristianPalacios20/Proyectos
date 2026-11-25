import React from "react";
import { View, TouchableOpacity, Image, Text, StyleSheet } from "react-native";

import { useNavigation, useRoute } from "@react-navigation/native";
import { BlurView } from "expo-blur";

import BarraCurva from "../menus/BarraCurva"

import iconHomeII from "../../assets/icons/iconHome.png";
import iconHomeActiII from "../../assets/icons/iconHomeActiII.png";

import iconUsersActivo from "../../assets/icons/iconUsers.png";
import iconUsersInac from "../../assets/icons/iconUsersInac.png";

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
      <View style={styles.menuContainer}> 
        
        {/* <BarraCurva /> */}
        {opcionesMenu.map((opcion) => {
          const activo = route.name === opcion.ruta;

          const contenido = (
            <>
              <Image
                source={activo ? opcion.iconoActivo : opcion.icono}
                style={styles.menuIcon}
              />
              {!activo && <Text style={styles.menuText}>{opcion.nombre}</Text>}
            </>
          );

          return (
            <TouchableOpacity
              key={opcion.ruta}
              onPress={() => navigation.navigate(opcion.ruta)}
              style={styles.menuButton}
            >
              {activo ? (
                <View
                  // intensity={80}
                  // tint="systemMaterial"
                  style={styles.blurButtom}
                >
                  <View
                    style={{
                      borderWidth: 1,
                      borderRadius: 100,
                      alignItems: "center",
                      justifyContent: "center",
                      width: 40,
                      height: 40,
                      backgroundColor: "black",
                    }}
                  >
                    {contenido}
                  </View>
                </View>
              ) : (
                contenido
              )}
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.floatingActionContaine}>
        <TouchableOpacity
          style={styles.floatingActionButton}
          onPress={() => {
            alert("hola");
          }}
        >
          <Text style={{ color: "white", fontSize: 20 }}>+</Text>
        </TouchableOpacity>
      </View>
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
  },

  menuContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 15,
    paddingVertical: 6,
    gap: 4,
    borderRadius: 100,
    backgroundColor: "black",
    // backgroundColor: "rgba(0,0,0,100)",
  },

  menuButton: {
    // position: "absolute",
    width: 65,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
  },

  blurButtom: {
    position: "absolute",
    bottom: 15,
    width: 50,
    height: 50,
    // padding: 5,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
    // borderWidth: 2,
    borderColor: "black",
    // backgroundColor: "trasparent",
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
    color: "white",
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
