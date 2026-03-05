import { View, Image, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card, Text } from "react-native-paper";
import foodJSON from "../data.json";
import { useEffect, useState } from "react";
import { Link } from "expo-router";

export default function Home() {
  const [foodData, setFoodData] = useState<any[]>([]);

  useEffect(() => {
    try {
      setFoodData(foodJSON.foods || []);
    } catch (error) {
      console.error("Error loading food data:", error);
    }
  }, []);

  const renderFood = ({ item }: { item: any }) => (
    <View style={{ flex: 1, margin: 8 }}>
      <Link
        href={{
          pathname: "/detail",
          params: { id: item.id },
        }}
        asChild
      >
        <Card
          style={{
            height: 220,
            backgroundColor: "#FFFFFF",
            borderRadius: 12,
            shadowColor: "#000",
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}
        >
          <View style={{ margin: 8 }}>
            <Image
              source={{ uri: item.image }}
              style={{
                width: "100%",
                height: 120,
                resizeMode: "cover",
                borderRadius: 8,
              }}
            />
          </View>
          <Card.Content style={{ paddingTop: 4 }}>
            <Text
              variant="titleMedium"
              style={{
                fontWeight: "bold",
                textAlign: "center",
                marginBottom: 4,
                color: "#004D40",
              }}
            >
              {item.name}
            </Text>
            <Text
              variant="bodySmall"
              style={{
                textAlign: "center",
                color: "#666",
              }}
            >
              {item.region}
            </Text>
          </Card.Content>
        </Card>
      </Link>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#E0F7F4" }}>
      <View style={{ padding: 16 }}>
        <Text
          variant="headlineMedium"
          style={{
            textAlign: "center",
            marginBottom: 16,
            fontWeight: "bold",
            color: "#98b2d9ff",
          }}
        >
          Makanan Khas Indonesia 
        </Text>
      </View>

      <FlatList
        data={foodData}
        renderItem={renderFood}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{
          padding: 10,
          paddingBottom: 30,
        }}
        showsVerticalScrollIndicator={true} // ✅ tampilkan scrollbar
      />
    </SafeAreaView>
  );
}
