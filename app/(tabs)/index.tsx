import PickOrSkip from "@/components/pick-or-skip";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <PickOrSkip></PickOrSkip>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  count: {
    fontSize: 18,
    marginBottom: 20,
  },
});
