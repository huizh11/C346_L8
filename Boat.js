import React from 'react';
import { View, Text, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const Boat = ({ name, description, icon_name, icon_color, picture }) => {
    return (
        <View>
            <Text>
                <MaterialCommunityIcons name={icon_name} color={icon_color} />
                {name}
            </Text>
            <Text>
                {description}
            </Text>
            <Image
                source={picture}
                style={{ width: 400, height: 500 }}
            />
        </View>
    );
};

export default Boat;