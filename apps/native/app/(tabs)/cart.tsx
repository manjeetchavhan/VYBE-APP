import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCallback } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const fontFamily = "PlusJakartaSans_400Regular";
const fontBold = "PlusJakartaSans_700Bold";
const fontExtrabold = "PlusJakartaSans_800ExtraBold";

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const onExplore = useCallback(() => {
    router.replace("/(tabs)");
  }, [router]);

  return (
    <View
      className="flex-1 bg-background-light"
      style={{ paddingTop: insets.top }}
    >
      {/* Header */}
      <View className="px-5 pt-6 pb-4 border-b border-primary/10 flex-row items-center justify-between">
        <Text
          className="text-2xl text-zinc-900"
          style={{ fontFamily: fontExtrabold }}
        >
          My Bag
        </Text>
        <View className="w-8 h-8 rounded-full bg-primary/10 items-center justify-center">
          <MaterialIcons name="shopping-bag" size={18} color="#e92063" />
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Empty state */}
        <View className="flex-1 items-center justify-center px-10 py-20">
          <View className="w-28 h-28 rounded-full bg-primary/8 items-center justify-center mb-6">
            <MaterialIcons name="shopping-bag" size={56} color="#e92063" />
          </View>

          <Text
            className="text-2xl text-zinc-900 text-center mb-2"
            style={{ fontFamily: fontExtrabold }}
          >
            Your bag is empty
          </Text>
          <Text
            className="text-sm text-slate-400 text-center mb-10 leading-relaxed"
            style={{ fontFamily }}
          >
            Add pieces you love from stores, occasions, or the live heatmap to
            start building your look.
          </Text>

          <Pressable
            onPress={onExplore}
            className="bg-primary px-8 py-4 rounded-full flex-row items-center gap-2 shadow-lg active:opacity-90"
          >
            <MaterialIcons name="explore" size={20} color="white" />
            <Text
              className="text-white font-bold text-sm"
              style={{ fontFamily: fontBold }}
            >
              Explore Stores
            </Text>
          </Pressable>
        </View>

        {/* Suggestions strip */}
        <View className="px-5 pb-10">
          <Text
            className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4"
            style={{ fontFamily: fontBold }}
          >
            You might like
          </Text>
          <View className="flex-row gap-3">
            <Pressable
              onPress={() => router.replace("/(tabs)/heatmap")}
              className="flex-1 bg-white border border-primary/10 rounded-2xl p-4 items-center gap-2 shadow-sm"
            >
              <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center">
                <MaterialIcons
                  name="local-fire-department"
                  size={22}
                  color="#e92063"
                />
              </View>
              <Text
                className="text-xs font-bold text-zinc-800 text-center"
                style={{ fontFamily: fontBold }}
              >
                Live Heatmap
              </Text>
              <Text
                className="text-[10px] text-slate-400 text-center"
                style={{ fontFamily }}
              >
                See what's trending now
              </Text>
            </Pressable>
            <Pressable
              onPress={() => router.replace("/(tabs)/planner")}
              className="flex-1 bg-white border border-primary/10 rounded-2xl p-4 items-center gap-2 shadow-sm"
            >
              <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center">
                <MaterialIcons name="route" size={22} color="#e92063" />
              </View>
              <Text
                className="text-xs font-bold text-zinc-800 text-center"
                style={{ fontFamily: fontBold }}
              >
                Plan a Route
              </Text>
              <Text
                className="text-[10px] text-slate-400 text-center"
                style={{ fontFamily }}
              >
                Build your shopping day
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
