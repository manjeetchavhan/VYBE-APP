import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCallback } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const MAP_IMAGE_URI =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAD8MVjQkPgNJ1UjQ-GbwH2eYL8h5R7FuJ8SVQmErz2o7YApyeU_Sydz0xl-2Clus3XrBA2zg_9N_B9x4_Qy3u8llkKkOb_afrQeguSfgSYDYdbG41rF8g4lH0v_D-9CZLNWyQMWl5JYPgljfw6JHOoOtcmMPO9vfOaQS3xNJsU8JN-Cz4a8fIH-yV79lMdDBEg12AJC47bUstFVRkg9EdLtys9OgnXIaUCDxHMZsApvPJ2b4sAmyiin_IYd1Xy_W539GufOFfzPBOs";

const fontFamily = "PlusJakartaSans_400Regular";
const fontBold = "PlusJakartaSans_700Bold";
const fontExtrabold = "PlusJakartaSans_800ExtraBold";

const ROUTE_STOPS = [
  {
    title: "Anita's Bridal Couture",
    duration: "60 min",
    tags: ["Heavy Embroidery", "Bridal Special"],
    budgetPct: 45,
  },
  {
    title: "The Velvet Trunk",
    duration: "90 min",
    tags: ["Minimalist Chic", "Contemporary"],
    budgetPct: 30,
  },
  {
    title: "Glimmer Jewels",
    duration: "45 min",
    tags: ["Statement Kundan", "Accessories"],
    budgetPct: 25,
  },
];

export default function MyVibeRouteResults() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const onBack = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <View
      className="flex-1 bg-background-light"
      style={{ paddingTop: insets.top }}
    >
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-4 border-b border-primary/10 bg-background-light/95">
        <Pressable
          onPress={onBack}
          className="w-10 h-10 rounded-full bg-white border border-primary/5 items-center justify-center shadow-sm"
        >
          <MaterialIcons name="arrow-back" size={24} color="#e92063" />
        </Pressable>
        <Text
          className="text-lg font-bold tracking-tight text-zinc-900"
          style={{ fontFamily: fontBold }}
        >
          My Vibe Route
        </Text>
        <Pressable className="w-10 h-10 rounded-full bg-white border border-primary/5 items-center justify-center shadow-sm">
          <MaterialIcons name="ios-share" size={22} color="#e92063" />
        </Pressable>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 24,
          paddingBottom: 24 + insets.bottom + 80,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Title & Badge */}
        <View className="mb-6">
          <View className="flex-row items-center gap-2 mb-2">
            <View className="bg-primary/10 flex-row items-center gap-1 px-3 py-1 rounded-full">
              <MaterialIcons name="auto-awesome" size={14} color="#e92063" />
              <Text
                className="text-[10px] font-extrabold tracking-widest uppercase text-primary"
                style={{ fontFamily: fontExtrabold }}
              >
                Optimized
              </Text>
            </View>
          </View>
          <Text
            className="text-3xl font-extrabold leading-tight text-zinc-900"
            style={{ fontFamily: fontExtrabold }}
          >
            Your South Delhi{"\n"}
            <Text className="text-primary">Sangeet Sprint</Text>
          </Text>
        </View>

        {/* Quick Stats */}
        <View className="flex-row gap-4 mb-8">
          <View className="flex-1 bg-white p-5 rounded-xl border border-primary/5 shadow-sm">
            <Text
              className="text-primary/60 text-xs font-bold uppercase tracking-wider mb-1"
              style={{ fontFamily: fontBold }}
            >
              Total Time
            </Text>
            <Text
              className="text-2xl font-extrabold text-zinc-900"
              style={{ fontFamily: fontExtrabold }}
            >
              4 Hours
            </Text>
          </View>
          <View className="flex-1 bg-white p-5 rounded-xl border border-primary/5 shadow-sm">
            <Text
              className="text-primary/60 text-xs font-bold uppercase tracking-wider mb-1"
              style={{ fontFamily: fontBold }}
            >
              Travel
            </Text>
            <Text
              className="text-2xl font-extrabold text-zinc-900"
              style={{ fontFamily: fontExtrabold }}
            >
              8.2 km
            </Text>
          </View>
        </View>

        {/* Map Preview */}
        <View className="w-full h-48 rounded-xl overflow-hidden mb-10 border-2 border-white shadow-lg">
          <Image
            source={{ uri: MAP_IMAGE_URI }}
            className="w-full h-full"
            resizeMode="cover"
            accessibilityLabel="Minimalist map showing a shopping route through South Delhi"
          />
          <View
            className="absolute inset-0"
            style={{
              backgroundColor: "transparent",
              // gradient overlay simulated with a view; RN LinearGradient would be better if available
            }}
          />
          <View className="absolute bottom-3 left-3 bg-white/90 px-3 py-1.5 rounded-full flex-row items-center gap-1.5 shadow-sm">
            <MaterialIcons name="straighten" size={16} color="#e92063" />
            <Text
              className="text-[11px] font-bold text-zinc-800"
              style={{ fontFamily: fontBold }}
            >
              Fastest route via Hauz Khas
            </Text>
          </View>
        </View>

        {/* Route List with timeline */}
        <View className="relative pl-4" style={{ gap: 40 }}>
          {/* Timeline line - dashed vertical */}
          <View
            className="absolute left-7 top-4 bottom-4 w-0.5 opacity-30"
            style={{ backgroundColor: "#e92063" }}
          />
          {ROUTE_STOPS.map((stop, index) => (
            <View key={stop.title} className="relative flex-row gap-6">
              <View
                className="z-10 w-6 h-6 rounded-full bg-primary items-center justify-center"
                style={{
                  shadowColor: "#e92063",
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: 0.4,
                  shadowRadius: 15,
                  elevation: 4,
                }}
              >
                <Text
                  className="text-white text-[10px] font-bold"
                  style={{ fontFamily: fontBold }}
                >
                  {index + 1}
                </Text>
              </View>
              <View className="flex-1 bg-white p-5 rounded-xl shadow-sm border border-primary/5 mb-0">
                <View className="flex-row justify-between items-start mb-2">
                  <Text
                    className="font-bold text-lg text-zinc-900 flex-1"
                    style={{ fontFamily: fontBold }}
                  >
                    {stop.title}
                  </Text>
                  <View className="bg-primary/5 px-2 py-1 rounded-md">
                    <Text
                      className="text-xs font-bold text-primary"
                      style={{ fontFamily: fontBold }}
                    >
                      {stop.duration}
                    </Text>
                  </View>
                </View>
                <View className="flex-row flex-wrap gap-2 mb-4">
                  {stop.tags.map((tag) => (
                    <View
                      key={tag}
                      className="bg-slate-100 border border-primary/10 px-2 py-0.5 rounded-full"
                    >
                      <Text
                        className="text-[10px] font-bold text-zinc-700"
                        style={{ fontFamily: fontBold }}
                      >
                        {tag}
                      </Text>
                    </View>
                  ))}
                </View>
                <View>
                  <View className="flex-row justify-between mb-1">
                    <Text
                      className="text-[10px] font-bold uppercase tracking-wide text-zinc-500"
                      style={{ fontFamily: fontBold }}
                    >
                      Budget Allocation
                    </Text>
                    <Text
                      className="text-[10px] font-bold text-zinc-500"
                      style={{ fontFamily: fontBold }}
                    >
                      {stop.budgetPct}%
                    </Text>
                  </View>
                  <View className="w-full bg-zinc-100 h-1.5 rounded-full overflow-hidden">
                    <View
                      className="bg-primary h-full rounded-full"
                      style={{ width: `${stop.budgetPct}%` }}
                    />
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Festive Tip Card - saffron #f4a261 */}
        <View className="mt-12 bg-amber-100/80 border border-amber-200 rounded-xl p-5 flex-row gap-4">
          <View className="w-12 h-12 rounded-full bg-amber-200/60 items-center justify-center shrink-0">
            <MaterialIcons name="lightbulb" size={24} color="#f4a261" />
          </View>
          <View className="flex-1">
            <Text
              className="font-bold text-amber-700 mb-1"
              style={{ fontFamily: fontBold }}
            >
              Festive Tip
            </Text>
            <Text
              className="text-sm leading-relaxed text-zinc-700"
              style={{ fontFamily }}
            >
              Visit Glimmer Jewels after 4 PM for their exclusive trials and
              sparkling refreshments. Parking is easiest near the Velvet Trunk
              side lane.
            </Text>
          </View>
        </View>

        {/* Start Navigation CTA */}
        <Pressable className="mt-8 w-full bg-primary py-4 rounded-full flex-row items-center justify-center gap-2 shadow-lg active:opacity-90">
          <MaterialIcons name="navigation" size={22} color="white" />
          <Text
            className="text-white font-bold text-base"
            style={{ fontFamily: fontBold }}
          >
            Start Navigation
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
