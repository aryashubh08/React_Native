import { Text, View, Linking, StyleSheet, Image, TouchableOpacity,  } from 'react-native'
import React, { Component } from 'react'

export default function ActionCard() {
    function openWebsite(websiteLink:string) {
        Linking.openURL(websiteLink)
    }

    return (
      <View>
        <Text style={styles.headingText}>Blog Card</Text>
        <View style={[styles.card,styles.elevatedCard]}>
        <View style={styles.headingContainer}>
            <Text style={styles.headerText}>What's new in Javascript 21 - ES12</Text>
        </View>
        <Image source={{
            uri:'https://imgs.search.brave.com/sy0FQdRXyWRiCv8sjHUoJC6NO9AJhwejw7NkF34q_Nw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4t/ZnJvbnQuZnJlZXBp/ay5jb20vaG9tZS9h/bm9uLXJ2bXAvY3Jl/YXRpdmUtc3VpdGUv/c29jaWFsLW1lZGlh/L3VzZWNhc2UtcmVz/aXplLndlYnA'
        }} style={styles.cardImage}/>
        <View style={styles.bodyContainer}>
            <Text numberOfLines={3} style={styles.bodyText}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aut in perferendis eveniet laudantium illum minima odit, qui dolore voluptatem, magnam sunt iure libero tenetur maxime officia veritatis, deleniti modi doloribus.</Text>
        </View>
        <View style={styles.footerContainer}>
            <TouchableOpacity onPress={()=>openWebsite('https://reactnative.dev/docs/text#numberoflines')}>
                <Text style={styles.socialLink}>Read More</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>openWebsite('https://github.com/aryashubh08/React_Native')}>
                <Text style={styles.socialLink}>Follow Me</Text>
            </TouchableOpacity>
        </View>
        </View>
      </View>
    )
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
        height:360,
        borderRadius:6,
        marginVertical:12,
        marginHorizontal:16
    },
    elevatedCard:{
        backgroundColor:"#e07c24",
        elevation:3,
        shadowOffset:{
            width:1,
            height:1
        },
        shadowColor:"#333",
        shadowOpacity:0.5
    },
    headingContainer:{
        height:40,
        flexDirection:"row",
        justifyContent:"center",
        alignItems:"center"
    },
    headerText:{
       fontSize:16,
       fontWeight:"600"

    },
    cardImage:{
        height:190
    },
    bodyContainer:{
        padding:8,
        color:"white"
    },
    bodyText:{color:"white"},
    footerContainer:{
        padding:8,
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"space-evenly",
        
    },
    socialLink:{
        fontSize:14,
        backgroundColor:"white",
        paddingHorizontal:20,
        paddingVertical:6,
        borderRadius:4,
        shadowOffset:{
            width:1,
            height:1
        },
        shadowColor:"#333",
        
        
    }
})

