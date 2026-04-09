import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "Perfil">;

export default function Perfil({ route, navigation }: Props) {
    const userName = (route.params as { userName: string })?.userName;
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Perfil de {userName}</Text>
            <Button title="Voltar para Home" onPress={() => navigation.goBack()} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },
});