import { SafeAreaView } from "react-native-safe-area-context";
import { View, StyleSheet, Button, Text } from 'react-native';
import { useAudioPlayer} from "expo-audio"

const audioSource = require('../assets/audio/sample-3s.mp3');

export default function Audio (){
     const player = useAudioPlayer(audioSource);
    return (
        <SafeAreaView>
            <Text>Audio Screen</Text>
             <View style={{marginTop:20}}>
      <Button title="Play Sound" onPress={() => player.play()} />
      <Button
        title="Replay Sound"
        onPress={() => {
          player.seekTo(0);
          player.play();
        }}
      />
    </View>
        </SafeAreaView>
    )
} 

