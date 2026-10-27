import { useRef } from "react";
import {
  View,
  Text,
  Animated,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function Anim3() {
  const scale = useRef(new Animated.Value(1)).current;

  function animarBoton() {
    //// TIMING ////

    // Animated.timing(scale, {
    //     toValue: 1.2,
    //     duration: 20,
    //     useNativeDriver: true
    // }).start(()=>{
    //     Animated.timing(scale, {
    //         toValue: 1,
    //         duration: 200,
    //         useNativeDriver: true
    //     }).start()
    // })

    //// SPRING ////

    Animated.sequence([
      Animated.spring(scale, {
        toValue: 1.2,
        useNativeDriver: true,
        stiffness: 180,
        mass: 1,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start();
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <TouchableOpacity onPress={animarBoton}>
        <Animated.View
          style={{
            backgroundColor: "#14532D",
            padding: 20,
            borderRadius: 16,
            transform: [{ scale: scale }],
          }}
        >
          <Text style={{ color: "white", fontSize: 16 }}>Presióname</Text>
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
}
