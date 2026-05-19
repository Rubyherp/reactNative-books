// import { Link } from 'expo-router';
// import { Colors } from "../constants/Colors"
// import { StyleSheet, Text, View, useColorScheme } from 'react-native';
// import ThemedView from '../components/ThemedView';
// import ThemedText from '../components/ThemedText';

// function About() {
//     const colorScheme = useColorScheme();
//     const theme = Colors[colorScheme] ?? Colors.light;
//
//     return (
//         <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
//             <ThemedText style={styles.title}>About Page</ThemedText>
//             <Link href='/' style={styles.link}>
//                 <ThemedText>
//                     Back Home
//                 </ThemedText>
//             </Link>
//         </ThemedView>
//     )
// }
//
// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         alignItems: 'center',
//         justifyContent: 'center',
//     },
//     title: {
//         fontWeight: 'bold',
//         fontSize: 18,
//     },
//     img: {
//         marginVertical: 20,
//     },
//     link: {
//         marginVertical: 10,
//         borderBottomWidth: 1,
//     }
// })
//
// export default About;
