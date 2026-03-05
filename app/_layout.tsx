import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { PaperProvider } from 'react-native-paper';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <PaperProvider>
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="books" options={{ headerShown: false }} />
        <Stack.Screen name="todo" options={{ headerShown: false }} />
        <Stack.Screen name="localstorage" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
    </PaperProvider>
  );
}


// import { SafeAreaView } from "react-native-safe-area-context"
// import { View, StyleSheet, Button } from 'react-native';
// import { useAudioPlayer } from 'expo-audio';

// const audioSource = require('../assets/audio/sample-3s.mp3');
// export default function audio() {
//      const player = useAudioPlayer(audioSource);
//     return(
//         <SafeAreaView>
//             <text>Audio Screen</text>
//             <View style={{marginTop:20}}>
//       <Button title="Play Sound" onPress={() => player.play()} />
//       <Button
//         title="Replay Sound"
//         onPress={() => {
//           player.seekTo(0);
//           player.play();
//         }}
//       />
//     </View>
//         </SafeAreaView>
//     )
// }