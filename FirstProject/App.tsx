import React from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const App = () => {

const isDarkMode = useColorScheme() === 'dark'

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: isDarkMode ? 'black' : 'white' }}>
        <View style={styles.container}>
          <Text style={isDarkMode ? styles.whiteText : styles.darkText}>
            Hello From Shubham Arya 👋
          </Text>
        </View>
      </SafeAreaView>

    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
container:{
  flex:1,
  alignItems:'center',
  justifyContent:'center'
},
whiteText:{
  color:"white"
},
darkText:{
  color:"black"
}
})

export default App;
