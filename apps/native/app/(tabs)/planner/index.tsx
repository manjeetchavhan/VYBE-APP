import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { cn } from "heroui-native";
import { useCallback, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const OCCASIONS = [
  { id: "wedding", label: "Wedding", icon: "favorite", selected: true },
  { id: "sangeet", label: "Sangeet", icon: "celebration", selected: false },
] as const;

const BUDGET_OPTIONS = ["Value", "Mid-Range", "Luxury"] as const;

const NEIGHBORHOODS = [
  "South Delhi",
  "Chandni Chowk",
  "Shahpur Jat",
  "Mehrauli",
];

const fontFamily = "PlusJakartaSans_400Regular";
const fontBold = "PlusJakartaSans_700Bold";
const fontExtrabold = "PlusJakartaSans_800ExtraBold";

export default function ShoppingPlanner() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [occasion, setOccasion] = useState<"wedding" | "sangeet">("wedding");
  const [budget, setBudget] = useState<(typeof BUDGET_OPTIONS)[number]>(
    "Mid-Range"
  );
  const [neighborhood, setNeighborhood] = useState(NEIGHBORHOODS[0]);
  const [showNeighborhoodModal, setShowNeighborhoodModal] = useState(false);

  const onBack = useCallback(() => {
    router.replace("/(tabs)");
  }, [router]);

  const onGenerate = useCallback(() => {
    router.push("/(tabs)/planner/results");
  }, [router]);

  return (
    <View
      className="flex-1 bg-background-light"
      style={{ paddingTop: insets.top }}
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 24 + 80 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="pt-8 px-6 pb-4">
          <View className="flex-row items-center justify-between mb-6">
            <Pressable
              onPress={onBack}
              className="w-10 h-10 rounded-full bg-slate-100 items-center justify-center"
            >
              <MaterialIcons name="arrow-back" size={24} color="#475569" />
            </Pressable>
            <Text
              className="text-lg font-bold tracking-tight text-zinc-900"
              style={{ fontFamily: fontBold }}
            >
              Shopping Planner
            </Text>
            <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center">
              <MaterialIcons name="auto-awesome" size={22} color="#e92063" />
            </View>
          </View>
          <Text
            className="text-3xl font-extrabold leading-tight text-zinc-900"
            style={{ fontFamily: fontExtrabold }}
          >
            Let's plan your{" "}
            <Text className="text-primary">dream look</Text>
          </Text>
          <Text
            className="text-slate-500 mt-2 text-sm"
            style={{ fontFamily }}
          >
            Tell us your vibe, we'll map the route.
          </Text>
        </View>

        {/* Form */}
        <View className="px-6 gap-6">
          {/* Occasion */}
          <View className="gap-3">
            <Text
              className="text-sm font-bold uppercase tracking-widest text-slate-400"
              style={{ fontFamily: fontBold }}
            >
              Occasion
            </Text>
            <View className="flex-row gap-3">
              <Pressable
                onPress={() => setOccasion("wedding")}
                className={cn(
                  "flex-1 rounded-2xl p-4 items-center justify-center border-2",
                  occasion === "wedding"
                    ? "border-primary bg-primary/5"
                    : "border-slate-200 opacity-60"
                )}
              >
                <MaterialIcons
                  name="favorite"
                  size={28}
                  color={occasion === "wedding" ? "#e92063" : "#94a3b8"}
                />
                <Text
                  className="font-bold text-sm mt-2 text-zinc-800"
                  style={{ fontFamily: fontBold }}
                >
                  Wedding
                </Text>
                {occasion === "wedding" && (
                  <View className="absolute top-2 right-2">
                    <MaterialIcons
                      name="check-circle"
                      size={20}
                      color="#e92063"
                    />
                  </View>
                )}
              </Pressable>
              <Pressable
                onPress={() => setOccasion("sangeet")}
                className={cn(
                  "flex-1 rounded-2xl p-4 items-center justify-center border-2",
                  occasion === "sangeet"
                    ? "border-primary bg-primary/5"
                    : "border-slate-200 opacity-60"
                )}
              >
                <MaterialIcons
                  name="celebration"
                  size={28}
                  color={occasion === "sangeet" ? "#e92063" : "#94a3b8"}
                />
                <Text
                  className="font-bold text-sm mt-2 text-zinc-600"
                  style={{ fontFamily: fontBold }}
                >
                  Sangeet
                </Text>
                {occasion === "sangeet" && (
                  <View className="absolute top-2 right-2">
                    <MaterialIcons
                      name="check-circle"
                      size={20}
                      color="#e92063"
                    />
                  </View>
                )}
              </Pressable>
            </View>
          </View>

          {/* Budget Range */}
          <View className="gap-3">
            <Text
              className="text-sm font-bold uppercase tracking-widest text-slate-400"
              style={{ fontFamily: fontBold }}
            >
              Budget Range
            </Text>
            <View className="flex-row p-1 bg-slate-100 rounded-full">
              {BUDGET_OPTIONS.map((b) => (
                <Pressable
                  key={b}
                  onPress={() => setBudget(b)}
                  className={cn(
                    "flex-1 py-2 rounded-full items-center justify-center",
                    budget === b ? "bg-white shadow-sm" : ""
                  )}
                >
                  <Text
                    className={cn(
                      "text-sm font-semibold",
                      budget === b ? "text-primary" : "text-slate-500"
                    )}
                    style={{ fontFamily: "PlusJakartaSans_600SemiBold" }}
                  >
                    {b}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Preferred Neighborhood */}
          <View className="gap-3">
            <Text
              className="text-sm font-bold uppercase tracking-widest text-slate-400"
              style={{ fontFamily: fontBold }}
            >
              Preferred Neighborhood
            </Text>
            <Pressable
              onPress={() => setShowNeighborhoodModal(true)}
              className="flex-row items-center h-14 pl-12 pr-4 bg-slate-100 rounded-xl"
            >
              <MaterialIcons
                name="location-on"
                size={22}
                color="#e92063"
                style={{ position: "absolute", left: 16 }}
              />
              <Text
                className="text-base font-medium text-zinc-800"
                style={{ fontFamily: "PlusJakartaSans_500Medium" }}
              >
                {neighborhood}
              </Text>
              <MaterialIcons
                name="keyboard-arrow-down"
                size={24}
                color="#64748b"
                style={{ position: "absolute", right: 16 }}
              />
            </Pressable>
          </View>

          {/* CTA */}
          <Pressable
            onPress={onGenerate}
            className="w-full h-16 bg-primary rounded-full flex-row items-center justify-center gap-2 shadow-lg active:opacity-90"
          >
            <Text
              className="text-white font-bold text-base"
              style={{ fontFamily: fontBold }}
            >
              Generate My Vibe Route
            </Text>
            <MaterialIcons name="bolt" size={22} color="white" />
          </Pressable>
        </View>
      </ScrollView>

      {/* Floating share */}
      <Pressable
        className="absolute bottom-24 right-6 w-14 h-14 bg-black rounded-full items-center justify-center shadow-2xl"
        style={{ shadowColor: "#000", shadowOpacity: 0.3, shadowRadius: 8 }}
      >
        <MaterialIcons name="ios-share" size={24} color="white" />
      </Pressable>

      {/* Neighborhood picker modal */}
      <Modal
        visible={showNeighborhoodModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowNeighborhoodModal(false)}
      >
        <Pressable
          className="flex-1 justify-end bg-black/40"
          onPress={() => setShowNeighborhoodModal(false)}
        >
          <Pressable
            className="bg-white rounded-t-2xl pt-4 pb-8"
            style={{ paddingBottom: insets.bottom + 24 }}
            onPress={(e) => e.stopPropagation()}
          >
            <View className="w-10 h-1 bg-slate-200 rounded-full self-center mb-4" />
            <Text
              className="text-lg font-bold text-zinc-900 px-6 mb-4"
              style={{ fontFamily: fontBold }}
            >
              Preferred Neighborhood
            </Text>
            {NEIGHBORHOODS.map((n) => (
              <Pressable
                key={n}
                onPress={() => {
                  setNeighborhood(n);
                  setShowNeighborhoodModal(false);
                }}
                className="px-6 py-4 flex-row items-center justify-between"
              >
                <Text
                  className="text-base text-zinc-800"
                  style={{ fontFamily }}
                >
                  {n}
                </Text>
                {neighborhood === n && (
                  <MaterialIcons name="check" size={24} color="#e92063" />
                )}
              </Pressable>
            ))}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
