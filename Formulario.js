import { Text, Modal, SafeAreaView, StyleSheet, View, TextInput, Pressable } from "react-native";
import React from "react";
import CustomTextInput from "./components/customTextInput/CustomTextInput";
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function Formulario({ modalVisible, setModalVisible }) {
    return (
        <Modal animationType="slide" visible={modalVisible} backdropColor={'#ffffffff'}>
            <SafeAreaView>

                {/* Botón de cerrar */}
                <Pressable
                    style={styles.closeButton}
                    onPress={() => setModalVisible(false)}
                >
                    <Text style={styles.closeButtonText}>Cerrar</Text>
                </Pressable>
                <Text style={styles.titulo}>
                    Nueva {""}<Text style={styles.tituloBold}>Cita</Text>{""}
                </Text>
                <View>
                    <Text style={styles.homla}>Nombre </Text>
                    <View style={styles.inputWrapper}>
                        <Icon name="person" size={24} color="#222222ff" style={styles.iconInside} />
                        <CustomTextInput placeholder="Nombre"></CustomTextInput>
                    </View>

                    <Text style={styles.homla}>Apellidos</Text>
                    <View style={styles.inputWrapper}>
                        <Icon name="person" size={24} color="#222222ff" style={styles.iconInside} />
                        <CustomTextInput placeholder="Apellido"></CustomTextInput>
                    </View>
                </View>
            </SafeAreaView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#14ff0cff",
    },
    titulo: {
        textAlign: "left",
        marginLeft: 10,
        fontSize: 30,
        color: "#374151",
        fontWeight: "600",

    },
    tituloBold: {
        color: "#571717ff",
        fontWeight: "600",
    },
    homla: {
        marginTop: 20,
        marginLeft: 10,
        fontSize: 20,
        color: "#000000ff",
    },
    iconInside: {
        color: '#fff',
        marginRight: 8,
        marginLeft: 15,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#3f3f3fff',
        marginTop: 10,
        marginRight: 80,
        marginLeft: 10,
        borderRadius: 10,
    },
    closeButton: {
        alignSelf: 'flex-end',
        padding: 10,
        margin: 10,
        backgroundColor: '#ccc',
        borderRadius: 5,
    },

    closeButtonText: {
        color: '#000',
        fontWeight: 'bold',
    }
});