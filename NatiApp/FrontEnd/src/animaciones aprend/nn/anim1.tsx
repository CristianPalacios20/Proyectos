import { View, Text, Animated } from "react-native";
import { useEffect, useRef } from "react";

export default function anim1() {
  const opacidad = useRef(new Animated.Value(0)).current;

  useEffect(()=>{
    Animated.timing(opacidad, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
    }).start()
  }, [opacidad])
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Animated.View style={{ backgroundColor: "#14532D", opacity: opacidad, width: 120, height: 120 }}>
        <Text>Mi primera animación</Text>
      </Animated.View>
    </View>
  );
}
