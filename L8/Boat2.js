import React from 'react';
import {View,Text,Image,StyleSheet,Button,Alert} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';


const styles = StyleSheet.create({
    Box: {
        flex:1,
        flexDirection:'column',
        width:415,
        height:250,
        marginTop:30,
        backgroundColor:'navy',
        borderColor:"black",
        borderWidth:2,
        alignItems:'center',
        justifyContent:'center'

    },
    child:{
        color:'white',
        textAlign:'center',
    }
});



const Boat2 = ({icon_name,icon_color,boatName,boat_img,description}) => {
    return (
        <View style={styles.Box}>
            <Text style={[styles.child, {fontWeight:'bold', fontSize:25,marginTop:20}]}>
                <FontAwesome6 name={icon_name} size={27} color={icon_color}/>
                {boatName}
            </Text>
            <Text></Text>
            <Image source={boat_img}
                   style={{width:350,height:160,alignItems:'center'}} />
            <Text></Text>


        </View>
    )
}

export default Boat2;