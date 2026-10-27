import { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";

import { useModal } from "../../context/modalContext";
import { useNavigation } from "@react-navigation/native";

type props = {
  phone: string;
};
export default function modalConfirmCodigo({ phone }: any) {
  const { modalData, closeModal } = useModal();
  const navigation = useNavigation<any>();

  const posicionYModal = useRef(new Animated.Value(100)).current;
  const opacidadModal = useRef(new Animated.Value(0)).current;

  const continuar = () => {
    closeModal();

    navigation.navigate("Step1", {
      phone: modalData.phone,
    });
  };

  useEffect(() => {
    Animated.parallel([
      Animated.spring(posicionYModal, {
        toValue: 0,
        useNativeDriver: true,
      }),
      Animated.spring(opacidadModal, {
        toValue: 1,
        stiffness: 180,
        damping: 12,
        mass: 2,
        useNativeDriver: true,
      }),
    ]).start();
  }, [posicionYModal, opacidadModal]);

  return (
    <View style={styles.overlay}>
      <Animated.View
        style={[
          styles.modalContainer,
          { opacity: opacidadModal },
          { transform: [{ translateY: posicionYModal }] },
        ]}
      >
        <View style={styles.dragIndicatorContainer}>
          <View style={styles.dragIndicator} />
        </View>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>¿Deseas continuar?</Text>

          <Text style={styles.description}>
            Le enviaremos el código de autenticación al número de teléfono que
            proporcionó
          </Text>
        </View>

        <View style={styles.phoneContainer}>
          <Text style={styles.phoneText}>(+57) {modalData?.phone}</Text>
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.cancelButton} onPress={closeModal}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.continueButton} onPress={continuar}>
            <Text style={styles.continueButtonText}>Continuar</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },

  dragIndicatorContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },

  dragIndicator: {
    width: 40,
    height: 4,
    backgroundColor: "#B3B6B7",
    borderRadius: 100,
  },

  modalContainer: {
    position: "relative",
    width: "100%",
    height: 280,
    backgroundColor: "white",
    borderRadius: 20,
  },

  contentContainer: {
    gap: 8,
    marginTop: 20,
  },

  title: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },

  description: {
    textAlign: "center",
    fontSize: 14,
    fontWeight: "semibold",
    color: "#7B7D7D",
  },

  phoneContainer: {
    // borderWidth: 1,
    marginTop: 30,
  },

  phoneText: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },

  buttonsContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 80,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 10,
    // borderWidth: 1,
  },

  cancelButton: {
    justifyContent: "center",
    alignItems: "center",
    width: 150,
    height: 60,
  },

  cancelButtonText: {
    fontWeight: "bold",
    color: "red",
  },

  continueButton: {
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    width: 240,
    height: 60,
    backgroundColor: "black",
    borderTopLeftRadius: "100%",
  },

  continueButtonText: {
    color: "white",
    fontWeight: "bold",
  },
});
