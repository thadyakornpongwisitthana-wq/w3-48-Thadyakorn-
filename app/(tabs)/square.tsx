import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useState } from "react";

export default function Square(){
    // พท. สี่เหลี่ยม = กว้าง*ยาว
    // output = input * input
    // 50 = 5 * 10
    const[width, setWidth] = useState(0)
    const[lenght, setLenght] = useState(0)
    const[area, setArea] = useState(0)

    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>คำนวนพื้นที่สี่เหลี่ยม</Text>

            <Text>กว้าง {width} ซม. {lenght} ซม. พื้นที่คือ {area} ตร. ซม</Text>
            

            <TextInput 
            style={styles.textInput}
             placeholder="กรอกความกว้าง" value={width.toString()}
             onChangeText={(w) => setWidth(Number(w))}/>
             


            <TextInput 
            value=""
            style={styles.textInput} 
            placeholder="กรอกความยาว" />

            <Button title="คำนวณ" />
        </View>

    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"lightsamlon",
        justifyContent:"center",
        alignItems:"center"
    },
    mainTitle:{
        fontSize:20,
        fontWeight:"700"
    },
    textInput:{
        borderWidth: 1,
        width: "80%",
        borderColor:"green"
    }

})