import { StyleSheet, Text, View, useColorScheme } from "react-native";
import { Slot, Stack } from "expo-router";
import { Colors } from "../constants/Colors";
import { StatusBar } from "expo-status-bar";
import { UserProvider } from "../contexts/userContext";
import BooksProvider from "../contexts/BooksContext";

function RootLayout() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme] ?? Colors.light;

    return (
        <UserProvider>
            <BooksProvider>
                <StatusBar value="auto"></StatusBar>
                <Stack
                    screenOptions={{
                        headerStyle: { backgroundColor: theme.navBackground },
                        headerTintColor: theme.title,
                    }}
                >
                    <Stack.Screen name="(auth)" options={{ headerShown: false }} />
                    <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />
                    <Stack.Screen name="index" options={{ title: "Home" }} />
                </Stack>
            </BooksProvider>
        </UserProvider>
    );
}

export default RootLayout;
