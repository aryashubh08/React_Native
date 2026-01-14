import { Image, StyleSheet, Text, View } from 'react-native'
import React, { Component } from 'react'

export class FancyCards extends Component {
  render() {
    return (
      <View>
        <Text style={styles.headingText}>Trending Places</Text>
        <View style={[styles.card,styles.elevatedCard]}>
            <Image 
            source={{
                uri:'https://imgs.search.brave.com/iX0II5cHm1sptBwfI59DKKeFtWtfbOiaBkCp-9hjs4M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTQ0/OTMxNDgwOC9waG90/by9zdW5zZXQtb24t/cGFyaXMuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPWhSTFI3/TnpUQjlSalJYYUFZ/SHV1UlRBQWFuMExN/blQzYUJrU0Q2NWIz/b1U9'
            }} style={styles.cardImage}/>
            <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>Paris Tower</Text>
                <Text style={styles.cardLabel}>Paris City of Fashion</Text>
                <Text style={styles.cardDescription}>Lorem ipsum dolor sit amet, consectetur  doloribus, excepturi illo aspernatur recusandae nihil sed!</Text>
                 <Text style={styles.footer}>12 mins away</Text>
            </View>
        </View>
      </View>
    )
  }
}

const styles = StyleSheet.create({
    headingText:{
    fontSize:20,
    fontWeight:"bold",
    paddingHorizontal:8,
    color:"white"
    },
        card:{
            width:400,
            height:300,
            borderRadius:6,
            marginVertical:12,
            marginHorizontal:16
        },
    elevatedCard:{
        backgroundColor:"white",
        elevation:3,
        shadowOffset:{
            width:1,
            height:1
        },
        shadowColor:"black"
    },
    cardImage:{
        height:180,
        marginBottom:8,
        borderTopLeftRadius:6,
        borderTopRightRadius:6
    },
    cardBody:{
        flex:1,
        flexGrow:1,
        paddingHorizontal:12
    },
    cardTitle:{
        fontWeight:"bold",
        marginBottom:4,
        fontSize:18
    },
    cardLabel:{
        fontWeight:"semibold",
        fontSize:15
    },
    cardDescription:{
        color:"gray",
        fontSize:12
    },
    footer:{
        color:"gray",
        fontSize:10,
        fontWeight:"bold",
        marginTop:4
    },
})

export default FancyCards;