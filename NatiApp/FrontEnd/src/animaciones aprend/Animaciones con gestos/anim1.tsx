
import { useRef } from "react";
import {
  View,
  Text,
  Animated,
  PanResponder,
} from "react-native";

export default function ArrastrarElemento() {
  const posicionY = useRef(new Animated.Value(0)).current;

  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,

      onMoveShouldSetPanResponder: () => true,

      onPanResponderMove: (evento, gesto) => {
        posicionY.setValue(gesto.dy);
      },

      onPanResponderRelease: () => {
        Animated.spring(posicionY, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      },
    })
  ).current;

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Animated.View
        {...responder.panHandlers}
        style={{
          width: 120,
          height: 120,
          backgroundColor: "#14532D",
          borderRadius: 20,
          justifyContent: "center",
          alignItems: "center",
          transform: [{ translateY: posicionY }],
        }}
      >
        <Text style={{ color: "white" }}>
          Arrástrame
        </Text>
      </Animated.View>
    </View>
  );
}
