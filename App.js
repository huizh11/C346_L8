import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';

const Boat = ({ name, description, picture }) => {
    return (
        <View style={styles.card}>
            <Image source={picture} style={styles.image} />
            <Text style={styles.boatName}>{name}</Text>
            <Text style={styles.description}>{description}</Text>
        </View>
    );
};

const AllBoats = () => {
    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>🌸 GetABoat - For Sale 🌸</Text>

            <Boat
                name="SEA RAY SUNDANCER"
                description="Contoured lines and dramatic styling reveal a refined and powerful presence that will take your breath away."
                picture={require('./img/sea_ray.jpg')}
            />

            <Boat
                name="Four Winns Horizon 180"
                description="A sporty look and refined details truly set the Horizon 180 above all others."
                picture={require("./img/four_winns.jpg")}
            />

            <Boat
                name="Flipper 640 ST"
                description="A modern take on the classic, traditional hardtop and perfect for a family picnic."
                picture={require("./img/flipper.jpg")}
            />

            <Boat
                name="Princess V48"
                description="There is the option for an open design with a full-length cockpit and sunroof, or the enclosed deck saloon model, available with the option of a climate-controlled interior."
                picture={require("./img/princess.jpg")}
            />

            <Boat
                name="Bayliner 175 Bowrider"
                description="Its outboard power gives you increased cockpit space and quiet, fuel-efficient performance."
                picture={require("./img/bayliner.jpg")}
            />

            <Boat
                name="Fairline Targa 47"
                description="Stretch out on the large sun bed aft while friends lounge in the generously appointed cockpit."
                picture={require("./img/fairline.jpg")}
            />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFF6FA',
        padding: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#D46A9E',
        textAlign: 'center',
        marginBottom: 20,
        backgroundColor: '#FFE6F2',
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#F7C9DA',
    },
    card: {
        backgroundColor: '#FFD6E0',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#F0B7C8',
        shadowOffset: { width: 2, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: 180,
        borderRadius: 15,
        marginBottom: 15,
    },
    boatName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#A12C6A',
        backgroundColor: '#FFF0F6',
        paddingHorizontal: 15,
        paddingVertical: 6,
        borderRadius: 15,
        marginBottom: 10,
        textAlign: 'center',
    },
    description: {
        fontSize: 14,
        color: '#7A4E63',
        textAlign: 'center',
        fontStyle: 'italic',
    },
});

export default AllBoats;
