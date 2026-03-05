import { router, useLocalSearchParams } from "expo-router";
import { View, Image, ScrollView } from "react-native";
import data from "../data.json";
import { Card, Chip, IconButton, Text } from "react-native-paper";

export default function Detail() {
  const params = useLocalSearchParams();
  const foodId = params?.id;
  const food = data.foods.find((item) => item.id === foodId) || data.foods[0];

  return (
    <ScrollView style={{ backgroundColor: "#E0F7F4" }}>
      
      {/* Gambar Header */}
      <View style={{ height: 250, position: "relative" }}>
        <Image
          source={{ uri: food.image }}
          style={{
            width: "100%",
            height: "100%",
            resizeMode: "cover",
          }}
        />
        <IconButton
          icon="arrow-left"
          size={26}
          style={{
            position: "absolute",
            top: 50,
            left: 16,
            backgroundColor: "rgba(0,0,0,0.4)",
          }}
          iconColor="#fff"
          onPress={() => router.back()}
        />
      </View>

      {/* Isi Detail */}
      <View style={{ padding: 16, marginTop: -40 }}>
        <Card style={{ borderRadius: 16, paddingVertical: 10 }}>
          <Card.Content>
            <Text
              variant="headlineMedium"
              style={{
                fontSize: 26,
                fontWeight: "bold",
                marginBottom: 8,
                textAlign: "center",
                color: "#004D40",
              }}
            >
              {food.name}
            </Text>

            {/* Asal & kategori */}
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 8,
                marginBottom: 16,
              }}
            >
              <Chip icon="map-marker">{food.origin}</Chip>
              <Chip icon="silverware-fork-knife">{food.category}</Chip>
              <Chip icon="chef-hat">{food.difficulty}</Chip>
            </View>

            {/* Deskripsi */}
            <Text
              style={{
                fontSize: 15,
                color: "#444",
                lineHeight: 22,
                marginBottom: 20,
              }}
            >
              {food.description}
            </Text>

            {/* Info waktu */}
            <View
              style={{
                justifyContent: "center",
                marginBottom: 16,
              }}
            >
              <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 13, color: "#666", marginBottom: 4 }}>
                  ⏰ Waktu Memasak
                </Text>
                <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                  {food.cookingTime}
                </Text>
              </View>
                <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 13, color: "#666", marginBottom: 4 }}>
                  ⏰ Waktu Memasak
                </Text>
                <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                  {food.cookingTime}
                </Text>
              </View>
            </View>

            {/* Bahan-bahan */}
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                marginTop: 12,
                color: "#00796B",
              }}
            >
              🧂 Bahan-bahan:
            </Text>
            {food.ingredients.map((item, index) => (
              <Text
                key={index}
                style={{ fontSize: 14, color: "#333", marginLeft: 10 }}
              >
                • {item}
              </Text>
            ))}

            {/* Cara membuat */}
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                marginTop: 16,
                color: "#00796B",
              }}
            >
              🍳 Cara Membuat:
            </Text>
            {food.preparation.map((step, index) => (
              <Text
                key={index}
                style={{
                  fontSize: 14,
                  color: "#333",
                  marginLeft: 10,
                  marginBottom: 4,
                }}
              >
                {index + 1}. {step}
              </Text>
            ))}

            {/* Informasi Gizi */}
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                marginTop: 16,
                color: "#00796B",
              }}
            >
              🍽️ Informasi Gizi (per porsi):
            </Text>
            <Text style={{ fontSize: 14, color: "#333", marginLeft: 10 }}>
              Kalori: {food.nutrition.calories} kcal
            </Text>
            <Text style={{ fontSize: 14, color: "#333", marginLeft: 10 }}>
              Protein: {food.nutrition.protein}
            </Text>
            <Text style={{ fontSize: 14, color: "#333", marginLeft: 10 }}>
              Karbohidrat: {food.nutrition.carbs}
            </Text>
            <Text style={{ fontSize: 14, color: "#333", marginLeft: 10 }}>
              Lemak: {food.nutrition.fat}
            </Text>

            {/* Fun Facts */}
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                marginTop: 16,
                color: "#00796B",
              }}
            >
              🌟 Fun Facts:
            </Text>
            {food.funFacts.map((fact, index) => (
              <Text
                key={index}
                style={{
                  fontSize: 14,
                  color: "#333",
                  marginLeft: 10,
                  marginBottom: 4,
                }}
              >
                • {fact}
              </Text>
            ))}
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
}
