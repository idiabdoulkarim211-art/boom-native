import CreateScreen from "../../src/screens/CreateScreen";
import { router } from "expo-router";
export default function Create() {
  return <CreateScreen onClose={() => router.replace("/(tabs)")} />;
}
