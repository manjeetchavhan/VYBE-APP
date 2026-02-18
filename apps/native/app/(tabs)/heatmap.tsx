import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { MaterialIcons } from "@expo/vector-icons";
import { cn } from "heroui-native";
import { useMemo, useRef } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const MAP_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAyGqV8ikBvoWB-rzofsTnNj66tDyEZPp_AIJVpLTDjaemh5lUsjP96jn9805HzV3vVp7f-TW3yzzQg7ppYxRt_gdNp30J5NqwHAxKN0hvz5DmJn30vyXGooaGs6MND_eWsR7ecM4FFBsMdu2bOXDh4_JDVMim0l7Nl0UvV-yO4M8F0c7Xge8-ywvLEEsPOBiNkJtaNeK79SYEB1WMHAqCbRgcTDf9DNPbNGmWjweL2UfAKbaLkEr0g1F8YSXzzLvb-qfnG-ZoD-svO";

const STORES = [
  {
    name: "The Pali Village Store",
    rating: "4.8",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7_0Mma4lW_3iN-HFYEW7bTxJKZNonvtNmB-dat38nb4zlcpoCU9khrv4w8zmlSwvXBYR7--7uil4A2rbA6KOci3G-VB98-svRcgJaAHjfJBpdYs5CE6DNFy1YuWJsGF5QiZAVhk6TqAYZJjMdhY8-Nk9pwD8ueN2xb8qBViBNlYua9ZkVumsflYgAWGgGbk4sZ1t12qHJGf_0YrEX5WH_cyAKhu3sPIdC6dL_wRoWc23bMEvQjCgWH54CSEO1hpK3-aPBQsVTVdeP",
    hotSpot: false,
  },
  {
    name: "Nimai Artisanal",
    rating: "4.9",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIUkS6071njWmD7ng04iOVkZMwdU4-1xGwpoM8kPPhr7U8kCKV3nitYTzBNB6Kc-v5uF0TK6jx8bGfg9zSdgfudUnHwskSdnQRwOYdIpOGpJGQFG78_tJsLKKYfSfFwNWF6GSFk815xPekQ2kXGV9eFPjHFjbcaOGFwuOpUiF4t-q9fsxTwyKQTOQ15E9iN_ZCqfTbWwx_L_seNIg7VFmNdGiicqemRFRJQ_yMPug4hpBJ5wab5i6-0tZlWE4nh5jpjWinxZSZ4g4e",
    hotSpot: false,
  },
  {
    name: "Curio Cottage",
    rating: "Hot Spot",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDH12H9BRhNzDnWNmcIVXoz4_yvU6FnJS46pnhox2JVCfIyuAZeR_a94eVw-C9dRfQC7xyAUjGJ0Yepo-l6QnvsxfZDgByN5L0xAG3BLw7RQhdTdUkn5_lo2cXsgV6PdjyCsr1f8D1Gitx7iUu8hy4yI-tEwFALybBWQvzURj-3vdyEzftuIdLGEebuymsPSe_Ro7QyQ1hchFK-5wgGfUGv1MG_ficNZuNhx0gLFDghRK2JPzl9ugBvNCZXvtDmgsT09gXlWPdmKUJ4",
    hotSpot: true,
  },
];

const fontFamily = "PlusJakartaSans_400Regular";
const fontBold = "PlusJakartaSans_700Bold";

const glassStyle = {
  backgroundColor: "rgba(255,255,255,0.85)",
  borderRadius: 9999,
  borderWidth: 1,
  borderColor: "rgba(255,255,255,0.3)",
};

export default function LiveFashionHeatmap() {
  const insets = useSafeAreaInsets();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["28%", "55%", "90%"], []);

  return (
    <View className="flex-1 bg-zinc-200">
      {/* Map layer */}
      <View className="absolute inset-0">
        <Image
          source={{ uri: MAP_URL }}
          className="w-full h-full opacity-60"
          resizeMode="cover"
        />
        {/* Heat blobs - simplified circles */}
        <View
          className="absolute w-64 h-64 rounded-full bg-primary/30"
          style={{ top: "30%", left: "40%" }}
        />
        <View
          className="absolute w-48 h-48 rounded-full bg-saffron/25"
          style={{ bottom: "25%", left: "55%" }}
        />
        <View
          className="absolute w-56 h-56 rounded-full bg-gold/20"
          style={{ bottom: "15%", left: "48%" }}
        />
        {/* LIT NOW marker */}
        <View
          className="absolute items-center"
          style={{ top: "45%", left: "42%" }}
        >
          <View className="p-2 bg-white rounded-full shadow-lg border border-primary/20">
            <MaterialIcons name="local-mall" size={16} color="#e92063" />
          </View>
          <View className="mt-1 px-2 py-0.5 bg-primary rounded-full">
            <Text
              className="text-[10px] font-bold text-white uppercase"
              style={{ fontFamily: fontBold }}
            >
              LIT NOW
            </Text>
          </View>
        </View>
      </View>

      {/* Top bar - only safe area inset, no extra header space */}
      <View
        className="absolute left-0 right-0 z-20 p-4 gap-4"
        style={{ paddingTop: insets.top }}
      >
        <View className="flex-row items-center gap-3">
          <Pressable
            style={glassStyle}
            className="w-12 h-12 items-center justify-center shadow-sm"
          >
            <MaterialIcons name="menu" size={24} color="#334155" />
          </Pressable>
          <View
            style={[glassStyle, { flex: 1 }]}
            className="h-12 flex-row items-center px-4 gap-2 shadow-sm"
          >
            <MaterialIcons name="search" size={20} color="#e92063" />
            <TextInput
              className="flex-1 text-sm text-zinc-800"
              placeholder="Search Bandra, Kala Ghoda..."
              placeholderTextColor="#94a3b8"
              style={{ fontFamily }}
            />
          </View>
          <Pressable className="w-12 h-12 rounded-full bg-primary items-center justify-center shadow-lg">
            <MaterialIcons name="tune" size={22} color="white" />
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingBottom: 8 }}
        >
          <Pressable className="flex-row h-9 items-center justify-center gap-2 rounded-full bg-primary px-4 shadow-sm">
            <MaterialIcons name="local-fire-department" size={20} color="white" />
            <Text
              className="text-xs font-semibold text-white"
              style={{ fontFamily: "PlusJakartaSans_600SemiBold" }}
            >
              Live Heat
            </Text>
          </Pressable>
          <Pressable
            style={glassStyle}
            className="flex-row h-9 items-center justify-center gap-2 px-4 shadow-sm"
          >
            <MaterialIcons name="storefront" size={20} color="#475569" />
            <Text
              className="text-xs font-semibold text-zinc-600"
              style={{ fontFamily: "PlusJakartaSans_600SemiBold" }}
            >
              Boutiques
            </Text>
          </Pressable>
          <Pressable
            style={glassStyle}
            className="flex-row h-9 items-center justify-center gap-2 px-4 shadow-sm"
          >
            <MaterialIcons name="style" size={20} color="#475569" />
            <Text
              className="text-xs font-semibold text-zinc-600"
              style={{ fontFamily: "PlusJakartaSans_600SemiBold" }}
            >
              Thrift
            </Text>
          </Pressable>
          <Pressable
            style={glassStyle}
            className="flex-row h-9 items-center justify-center gap-2 px-4 shadow-sm"
          >
            <MaterialIcons name="event" size={20} color="#475569" />
            <Text
              className="text-xs font-semibold text-zinc-600"
              style={{ fontFamily: "PlusJakartaSans_600SemiBold" }}
            >
              Pop-ups
            </Text>
          </Pressable>
        </ScrollView>
      </View>

      {/* Right controls */}
      <View
        className="absolute right-4 z-20 gap-3"
        style={{ top: "50%", transform: [{ translateY: -60 }] }}
      >
        <Pressable
          style={glassStyle}
          className="w-12 h-12 items-center justify-center shadow-md"
        >
          <MaterialIcons name="my-location" size={24} color="#334155" />
        </Pressable>
        <View
          style={[glassStyle, { padding: 4 }]}
          className="gap-1 shadow-md"
        >
          <Pressable className="w-10 h-10 rounded-full items-center justify-center">
            <MaterialIcons name="add" size={22} color="#334155" />
          </Pressable>
          <View className="h-px w-6 bg-slate-200 self-center" />
          <Pressable className="w-10 h-10 rounded-full items-center justify-center">
            <MaterialIcons name="remove" size={22} color="#334155" />
          </Pressable>
        </View>
        <Pressable
          style={glassStyle}
          className="w-12 h-12 items-center justify-center shadow-md"
        >
          <MaterialIcons name="layers" size={24} color="#334155" />
        </Pressable>
      </View>

      {/* Left heat legend */}
      <View
        className="absolute left-4 z-20 bg-white/90 rounded-full py-4 px-2 shadow-sm border border-white/50 items-center gap-2"
        style={{ top: "50%", transform: [{ translateY: -60 }] }}
      >
        <View className="w-2 h-2 rounded-full bg-primary" />
        <View className="w-1 h-24 rounded-full flex-col">
          <View className="flex-1 rounded-full bg-primary" />
          <View className="flex-1 rounded-full bg-saffron" />
          <View className="flex-1 rounded-full bg-gold" />
        </View>
        <View className="w-2 h-2 rounded-full bg-gold mt-2" />
        <Text
          className="text-[8px] font-bold uppercase tracking-widest text-slate-500 mt-2"
          style={{ fontFamily: fontBold }}
        >
          Activity
        </Text>
      </View>

      {/* Bottom sheet */}
      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleIndicatorStyle={{ backgroundColor: "#cbd5e1" }}
        backgroundStyle={{
          backgroundColor: "rgba(255,255,255,0.92)",
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.6)",
        }}
      >
        <BottomSheetView style={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 24 }}>
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <View className="flex-row items-center gap-2 mb-0.5">
                <Text
                  className="text-xl font-bold text-zinc-900"
                  style={{ fontFamily: fontBold }}
                >
                  Bandra West
                </Text>
                <View className="bg-primary/10 px-2 py-0.5 rounded-full">
                  <Text
                    className="text-[10px] font-bold text-primary uppercase"
                    style={{ fontFamily: fontBold }}
                  >
                    Trending Now
                  </Text>
                </View>
              </View>
              <Text
                className="text-sm text-slate-500 font-medium"
                style={{ fontFamily }}
              >
                Boho-Chic & Artisanal Vibe
              </Text>
            </View>
            <View className="items-end">
              <Text
                className="text-2xl font-bold text-primary"
                style={{ fontFamily: fontBold }}
              >
                42
              </Text>
              <Text
                className="text-[10px] font-bold text-slate-400 uppercase"
                style={{ fontFamily: fontBold }}
              >
                Live Stores
              </Text>
            </View>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 16, marginBottom: 20 }}
          >
            {STORES.map((s) => (
              <View key={s.name} className="w-32">
                <View className="h-20 rounded-lg overflow-hidden mb-2 shadow-sm">
                  <Image
                    source={{ uri: s.uri }}
                    className="w-full h-full"
                    resizeMode="cover"
                  />
                  {s.hotSpot ? (
                    <View className="absolute top-1 right-1 bg-primary px-1.5 py-0.5 rounded-full">
                      <Text
                        className="text-[8px] font-bold text-white uppercase"
                        style={{ fontFamily: fontBold }}
                      >
                        Hot Spot
                      </Text>
                    </View>
                  ) : (
                    <View className="absolute top-1 right-1 flex-row items-center gap-1 bg-white/90 px-1.5 py-0.5 rounded-full">
                      <MaterialIcons name="star" size={10} color="#e92063" />
                      <Text
                        className="text-[10px] font-bold text-zinc-800"
                        style={{ fontFamily: fontBold }}
                      >
                        {s.rating}
                      </Text>
                    </View>
                  )}
                </View>
                <Text
                  className="text-[11px] font-bold text-zinc-800"
                  style={{ fontFamily: fontBold }}
                  numberOfLines={1}
                >
                  {s.name}
                </Text>
              </View>
            ))}
          </ScrollView>
          <Pressable className="w-full bg-primary py-3 rounded-full flex-row items-center justify-center gap-2 shadow-lg active:opacity-90">
            <MaterialIcons name="explore" size={20} color="white" />
            <Text
              className="text-white font-bold text-base"
              style={{ fontFamily: fontBold }}
            >
              Explore Bandra's Best
            </Text>
          </Pressable>
        </BottomSheetView>
      </BottomSheet>
    </View>
  );
}
