import { StyleSheet, Text, View, Image } from "react-native";
import { Link } from 'expo-router';

import ThemedView from '../components/ThemedView';
import ThemedLogo from "../components/ThemedLogo";
import Spacer from "../components/spacer";
import ThemedText from "../components/ThemedText";

export default function Home() {
    return (
        <ThemedView style={styles.container}>
            <ThemedLogo />
            <Spacer height={20} />
            <ThemedText style={[styles.title, { color: 'purple' }]}>Number 1 </ThemedText>

            <Spacer height={10} />
            <ThemedText>Reading List App</ThemedText>
            <Spacer />

            <Link href="/login" style={styles.link}>
                <ThemedText>
                    Login
                </ThemedText>
            </Link>
            <Spacer height={20} />
            <Link href="/register" style={styles.link}>
                <ThemedText>
                    Register
                </ThemedText>
            </Link>
            <Spacer />
            <Link href="/profile" style={styles.link}>
                <ThemedText>
                    Profile
                </ThemedText>
            </Link>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontWeight: 'bold',
        fontSize: 18,
    },
    img: {
        marginVertical: 20,
    },
})
