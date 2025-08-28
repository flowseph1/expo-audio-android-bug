import { Button, StyleSheet } from "react-native";

import { ThemedView } from "@/components/ThemedView";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";

export default function HomeScreen() {
  const player = useAudioPlayer(
    "https://actions.google.com/sounds/v1/alarms/bugle_tune.ogg"
  );
  const playerStatus = useAudioPlayerStatus(player);

  const togglePlay = () => {
    if (playerStatus.playing) {
      player.pause();
    } else {
      player.play();
    }
  };

  const seek = () => {
    player.seekTo(0);
  };

  console.log(playerStatus.isLoaded);

  return (
    <ThemedView style={styles.container}>
      <Button title='Play/Pause' onPress={togglePlay} />
      <Button title='Seek to 0' onPress={() => seek()} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
