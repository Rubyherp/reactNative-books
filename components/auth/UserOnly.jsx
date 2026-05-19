import { useRouter } from "expo-router";
import { useUser } from "../../hooks/useUser";
import { Text } from "react-native";
import { useEffect } from "react";
import ThemedLoader from "../ThemedLoader";

export default function UserOnly({ children }) {
    const { user, authChecked } = useUser();

    const router = useRouter();

    useEffect(() => {
        if (authChecked && user == null) {
            router.replace('/login');
        }
    }, [user, authChecked]);


    if (!authChecked || !user) {
        return (
            <ThemedLoader />
        )
    }

    return children;

}
