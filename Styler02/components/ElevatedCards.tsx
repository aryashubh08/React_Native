import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { Component } from 'react'

export class ElevatedCards extends Component {
  render() {
    return (
      <View>
        <Text style={styles.headingText}>Elevated Cards</Text>
<ScrollView horizontal={true} style={styles.container}>
    <View style={[styles.card, styles.elevatedCard]}>
        <Text>Tap</Text>
    </View>
     <View style={[styles.card, styles.elevatedCard]}>
        <Text>me</Text>
    </View>
     <View style={[styles.card, styles.elevatedCard]}>
        <Text>to</Text>
    </View>
     <View style={[styles.card, styles.elevatedCard]}>
        <Text>scroll</Text>
    </View>
     <View style={[styles.card, styles.elevatedCard]}>
        <Text>more</Text>
    </View>
     <View style={[styles.card, styles.elevatedCard]}>
        <Text>👋</Text>
    </View>
</ScrollView>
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
    container:{
        padding:8
    },
    card:{
width:100,
height:100,
flex:1,
alignItems:"center",
justifyContent:"center",
borderRadius:4,
margin:8,


    },
    elevatedCard:{
        backgroundColor:"#cad5e2",
        elevation:4,
        shadowOffset:{
            width:1,
            height:1
        },
        shadowColor:"black",
        shadowOpacity:0.4,
        shadowRadius:2
    }
})


export default ElevatedCards