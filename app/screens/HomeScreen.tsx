import React, { useState } from "react";
import { View, Text, Button, StyleSheet, } from "react-native";
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from "../types/navigation";


type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ route, navigation }: Props) {
    const { userId, userName } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bem-vindo, {userName}!</Text>
            <Text style={styles.subtitle}>Seu ID de usuário é: {userId}</Text>

            <View style={styles.buttonContainer}>
                <Button title="Voltar" onPress={() => navigation.goBack} />
                <Button title="Logout (Reset)" onPress={() => navigation.reset({ index: 0, routes: [{ name: "Login" }]})} />
                <Button title="Ver Perfil" onPress={() => navigation.navigate("Perfil", { userName })} />
            </View>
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
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: "gray",
        marginBottom: 20,
    },
    buttonContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "60%",
    },
});