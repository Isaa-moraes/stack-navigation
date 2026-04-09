import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, } from "react-native";
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import { RootStackParamList } from "../types/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;


export default function LoginScreens({ navigation }: Props) {
    const [nome, setnome] = useState("");

    const realizarLogin = () => {
        if (nome.length > 0) {
    //     alert(`Bem-vindo, ${nome}!`);
    // } else {            
    //     alert("Por favor, digite seu nome.");
            navigation.navigate("Home",{
                userId: 'ID-' +Math.random().toString(),
                userName: nome
            });
        }

        console.log("Nome do usuário:", nome);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sistema de Tarefas</Text>
            <TextInput style={styles.input} placeholder="Digite seu nome" value={nome} onChangeText={setnome} />
            <Button title="Entrar" onPress={realizarLogin} />
        </View>
    );
};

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
    input: {
        width: "100%",
        height: 40,
        borderWidth: 1,
        borderColor: "gray",
        marginBottom: 10,
        paddingHorizontal: 10,
    },
});