import { Text, View } from "react-native";
import { useAuth } from '@clerk/clerk-expo'
import { Redirect } from "expo-router";


export default function Index() {

  const { isSignedIn, isLoaded, signOut } = useAuth()

  if (!isLoaded) {
    return null;
  }

  if (!isSignedIn) {
    return <Redirect href={"/(auth)"} />
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text className="text-red-500">kjkjh</Text>
    </View>
  );
}
