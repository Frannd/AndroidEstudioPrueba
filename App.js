import React, { useState } from "react";
import { Pressable, SafeAreaView, StyleSheet, Text } from 'react-native';
import Formulario from './Formulario';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';


const Tab = createBottomTabNavigator();
export default function App() {

  const [modalVisible, setModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        App de citas medicas {" "}
      <Text style={styles.titlesub}> Veterinaria</Text>
       </Text>
    <Pressable 
     onPress={()=> setModalVisible(true)} 
     style ={styles.btnNuevaCita}>

      <Text style={styles.btnNuevaCita}>Nueva Cita</Text>
    </Pressable>
     <Formulario modalVisible={modalVisible}
     setModalVisible={setModalVisible}/>
   </SafeAreaView>


  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#324261ff",
  },
  title: {
    textAlign: "center",
    fontSize: 30,
    color: "#374151",
    fontWeight: "bold",
  },
  container: {
    flex: 1,
    backgroundColor: "#ffffffff",
    padding: 20,
  },
  titlesub: {
    textAlign: "center",
    fontSize: 40,
    color: "#740202ff",
    fontWeight: "900",
  },
  btnNuevaCita: {
    backgroundColor: '#6D28D9',     // Un morado vibrante
    paddingVertical: 15,            // Espaciado arriba y abajo
    paddingHorizontal: 20,          // Espaciado a los lados
    borderRadius: 10,               // Bordes redondeados
    marginHorizontal: 20,           // Separación de los bordes laterales

    fontSize: 30,
    color: "#ffffffff",
    alignItems: 'center',
  },
  nuevaCita: {
    color: "#ffffffff",
    fontSize: 20,
  },
  modalContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  btnCerrar: {
    backgroundColor: "#DC2626",
    padding: 10,
    borderRadius: 8,
    marginTop: 20,
  }
});
