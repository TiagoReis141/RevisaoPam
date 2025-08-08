import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Pressable, Image } from 'react-native';
import imagem from '../MeuProjeto/assets/casual_dog.png'

export default function App() {
  return (
    <View style={styles.container}>
      <Image
      source ={imagem}
      />
      <Text style= {styles.dia} >Ótimo dia!</Text>
      <Text>Como deseja acessar?</Text>
      <Pressable
      onPress={() => alert('Você pressionou')}
      style= {({pressed}) => ({
        backgroundColor: pressed ? '#43d38d' : '#12b667'
      })}
      >
        <Text style={{ color : 'white'}}>Como você deseja acessar?</Text>
      </Pressable>
      <Pressable
      onPress={() => alert('Você pressionou')}
      style= {({pressed}) => ({
        backgroundColor: pressed ? '#c2c2c2' : '#dbdbdb'
      })}
      >
        <Text style={{ color : 'black'}}>Como você deseja acessar?</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
