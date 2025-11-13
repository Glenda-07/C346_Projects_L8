import React from 'react';
import {Text,ScrollView,Button,Alert} from 'react-native';
import Boat2 from './Boat2.js';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const TheBoats = () => {
    return (
        <ScrollView style={{marginTop:40}}>
            <Text style={{fontWeight:'bold', fontSize:30, textAlign:'center', color:'white',backgroundColor:'navy'}}>
                My Boat App
            </Text>
            <Text></Text>

            <Text style={{fontWeight:'bold', fontSize:25, textAlign:'center', color:'black'}}>
                Welcome To My Boat App! -
                <FontAwesome6 name="face-smile-beam" size={24} color="navy" />
                -
            </Text>

            <Text></Text>
            <Text style={{fontWeight:'bold', fontSize:20, textAlign:'center', color:'white',backgroundColor:'navy'}}>Types of boats we have for sale:</Text>

            <Boat2
                icon_name="sailboat"
                icon_color="white"
                boatName=" SEA RAY 500 SUNDANCER "
                boat_img={require('./img/sea_ray.jpg')}
            />
            <Button title='More Info'  onPress={() => Alert.alert('More Info', 'Contoured lines and dramatic styling reveal a refined and powerful presence that will take your breath away.')
            }/>
            <Boat2
                icon_name="sailboat"
                icon_color="white"
                boatName=" Four Winns Horizon 180"
                boat_img={require('./img/four_winns.jpg')}
            />
            <Button title='More Info'  onPress={() => Alert.alert('More Info', 'A sporty look and refined details truly set the Horizon 180 above all others.')
            }/>
            <Boat2
            icon_name="sailboat"
            icon_color="white"
            boatName=" Flipper 640 ST "

            boat_img={require('./img/flipper.jpg')}
            />
            <Button title='More Info'  onPress={() => Alert.alert('More Info', 'A modern take on the classic, traditional hardtop and perfect for a family picnic.')
            }/>
            <Boat2
                icon_name="sailboat"
                icon_color="white"
                boatName=" Princess V48 "

                boat_img={require('./img/princess.jpg')}
            />
            <Button title='More Info'  onPress={() => Alert.alert('More Info', 'There is the option for an open design with a full-length cockpit and sunroof, or the enclosed deck saloon model, available with the option of a climate controlled interior.')
            }/>
            <Boat2
                icon_name="sailboat"
                icon_color="white"
                boatName=" Bayliner 175 Bowrider"

                boat_img={require('./img/bayliner.jpg')}
            />
            <Button title='More Info'  onPress={() => Alert.alert('More Info', 'Its outboard power gives you increased cockpit space and quiet, fuel-efficient performance.')
            }/>
            <Boat2
                icon_name="sailboat"
                icon_color="white"
                boatName=" Fairline Targa 47 "

                boat_img={require('./img/fairline.jpg')}
            />
            <Button title='More Info'  onPress={() => Alert.alert('More Info', 'Stretch out on the large sun bed aft while friends lounge in the generously appointed cockpit.')
            }/>

        </ScrollView>
    );
};

export default TheBoats;