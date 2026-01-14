import { View, Text, ScrollView, StyleSheet, Image } from 'react-native'
import React from 'react'

const ContactList = () => {
    const contacts = [
        {
          uid: 1,
          name: 'Hitesh Choudhary',
          status: 'Just an extra ordinary teacher',
          imageUrl: 'https://avatars.githubusercontent.com/u/11613311?v=4',
        },
        {
          uid: 2,
          name: 'Anurag Tiwari',
          status: 'I ❤️ To Code and Teach!',
          imageUrl: 'https://avatars.githubusercontent.com/u/94738352?v=4',
        },
        {
          uid: 3,
          name: 'Sanket Singh',
          status: 'Making your GPay smooth',
          imageUrl: 'https://avatars.githubusercontent.com/u/29747452?v=4',
        },
        {
          uid: 4,
          name: 'Anirudh Jwala',
          status: 'Building secure Digital banks',
          imageUrl: 'https://avatars.githubusercontent.com/u/25549847?v=4',
        },
      ];
  return (
    <View>
      <Text style={styles.headingText}>Contact List</Text>
      <ScrollView style={styles.container} scrollEnabled={false}>
        {contacts.map(({uid, name, status,imageUrl})=>(
            <View key={uid} style={styles.userCard}>
                <Image style={styles.userImage} source={{
                    uri:imageUrl
                }}/>
               <View>
                 <Text style={styles.username}>{name}</Text>
                <Text style={styles.status}>{status}</Text>
               </View>
            </View>
        ))}
      </ScrollView>
       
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
    container:{
        paddingHorizontal:16
    },
    userCard:{
        flex:1,
        flexDirection:"row",
        alignItems:"center",
        backgroundColor:"#8d3daf",
        padding:8,
        marginBottom:4,
        borderRadius:10
    },
    userImage:{
        width:60,
        height:60,
        borderRadius:60/2,
        marginRight:14
    },
    username:{
        color:"white"
    },
    status:{
        color:"gray",
        fontSize:12
    }
})
export default ContactList