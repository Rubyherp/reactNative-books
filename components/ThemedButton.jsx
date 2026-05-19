import { Pressable, StyleSheet } from "react-native";
import { Colors } from "../constants/Colors";

export default function ThemedButton({ style, ...props }) {

    return (
        <Pressable
            style={({ pressed }) => [styles.btn, style, pressed && styles.pressed]}
            {...props}
        >
            {/* <Text style={{ color: '#f2f2f2' }}>Login</Text> */}
        </Pressable>
    )
}

const styles = StyleSheet.create({
    btn: {
        backgroundColor: Colors.primary,
        padding: 10,
        borderRadius: 6,
        marginVertical: 10
    },
    pressed: {
        opacity: 0.5
    },
})
