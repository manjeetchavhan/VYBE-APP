import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { cn } from "heroui-native";
import { useCallback, useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const AREAS = [
  "Mumbai South",
  "Bandra West",
  "Colaba",
  "Juhu",
  "South Delhi",
  "Chandni Chowk",
  "Shahpur Jat",
  "Mehrauli",
];

const FESTIVALS = [
  {
    label: "Diwali",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKRm89leczPNsbRdunvhA9wm0125Gb2BEO_eKA3V2sOCQ-vHDKDZwXia1hsXyHBYyHrzbEntZbw3Gu5IcgOCwmzW99_zxN6eWUTzmlVZnC4KUHD6B6igl2RV_FusTAB5t3NOeg15xAi5P1vBI9eUUfBFwi6kfNMe5pzVr2gRD7DeOWUPfWXwcZ8Iz7FzVaXguqh2gMdJs-xKlFzz27Iw1OXv7W_O6cuF1-zUZ1eAJTB05TZhhnl6il9_ZXb1oXHYSC6C0GlkwosOLr",
  },
  {
    label: "Navratri",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0lEAa0jtqakW5wdIRWnzi_HD8IiKr652KYowj0wxOymk_oUsLiLOt8SvABQdDk6jznZFOgYHvT5eYJ9ScGihGORD-tfbVFjLoMnYaraLQQ21jLt8TpCTP_06mzCyl2ZOAnDQgmLb2twIchHzoOvGWozL56dG_-pVemOCAGZkVG57xMXWKC8WGiQjFDva_80gy83n2TJzJjIwFzLmcYsuwtxKkiICHpRQIbuZp-WOu6gvjHnhJXAyvZXnSZV6Ue-oNAIJICeNxfboG",
  },
  {
    label: "Weddings",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDb-HtOUJYcXVDSWMkJiNLQ-g269dI-UETK6IiHWpwFGHgOJgrZEjullbVJpnuzSg2WtUfhXR99gSXnl3IOTV1CwY2fbge-n4c4vux88RmD7X1HItpIjd24WXpokEAZ6zXNINGbAdLu1M3scnThPZArVPcpRS3LhKv1BBzJ-Fg17teTqOmauChyJQSx-LP874n9yoLclQ2ZMAUofN5wJHuzcbZM3wMQq3Qnlap_FFTOHtk0hcF4g20HXhG46Cpw7M3ZsTbMgLDd4eDw",
  },
  {
    label: "Resort",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfsa1-PKu5oycZUXoJLwRrVgyywNPGaiDFDUTShiZ8b-8kNq8sHBQKbnxVQQJLolF7RkCOr_cbF1RplnhdRr-YrPJTuIOi1m0DOzCUaBXQWo9Vnzvtfo6a1M7NTFbBojhwRlc2F2XhAAn-Btk0L7c4jPPXS2NBQ7tqeKshJft8keKnTM2Dcb0rxCadsNtIG5CNJRSTzSJEVaWrp2rx4w6qU4QbLiGDmcq3Kg_tlQGrKRQgOvR2YDVCLJqhhrUvapKkHqudt2Ct1ehn",
  },
];

const VIBE_CARDS = [
  {
    title: "Bridal Luxe",
    occasion: "Weddings",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCa1lNx20_tOXnuHqIGtDsVlEkLvjuW3lMaRRAFnS12PfCzViMgLFxM0shH32CNYRYSUwJwAXLCGf9x-u76xnpOanr5dFcwOCF7JjWg9ldqc-pHJWXkmxdIhPwRyHxWTz6AIB86ZX3Lx8bqfGCTMKLMLCtullHxXQvCe2VslmP1lm7SZkL1shbV-gHH7bJu5MfW0MLLLVIq4HkLqz4AUOetEqmXlNkLziCb80IM1z6V4YAFvTZHI1TrN0cnDaSW8U8kM9kip5yMQ7US",
  },
  {
    title: "Streetwear",
    occasion: "Streetwear",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjyXBXcIEYdySjoHfa_ZEv1bm5tIbfo-6GqIhYie-sEAKiwFQ1j5Qj3nzYs4CxLN7ZwLZvoxCuC7LURXif3kuVQS6VcrGN848Y7at4801iVGTXye77WgRdw2p5cNkruEzDnkcy2Ibj4ZptsLRkJA41sMqjJxJQR8Ed_MLCgzDwIgrql2fHutQ11D7gmrs-zOAtEzWQJ98bXc0W3wwaZK3UmlXYoQlUhixQp6dXckVXGizmO_DZE6k27IFtw4-rJxHPNMtkQ0xqfQex",
  },
];

const MAP_TEASER_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDSIRaqFA-gWWZg5ikU6-fX4-ROr39ZF-YbREiBdzYFmB315OIljLma4omyes7J_hNTfG2Q_D0BdX6a_lk2I2Pwtz52F_p4TfCuY8w_dFJ5WNTUKA1bVc_gf4Ta8hgdaoEBlLzZOxdsb4i7095d0D6odcYpslHT8FqqTQDyrChXPMv0GCIWqNgHVuF0cW0RFWeheBAwMMq2AcTczeSIurS-6MhASwGlAPYfV0x02BR_rlCnwAJxvaBPNkrww6ZFLXSCHLBb4HRAyXAE";

const CREATORS = [
  {
    handle: "@Aisha_Vibes",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDukO71p2-mVI2LjQ4PEu09QAoVUNq2vgBoZXK9P2bv9Ik1yogVwZ8y_UQOdyJT5Wmch4C5QOIVRtAAs0JEcwFMX2thsh5Hy8sbc3j3fkRlKi8hjFXe8CDyPTDonaAMhWKVIc8dKfXyV73qc-Qg3PV3tTPxPw8DZ360aqJvCoagF6A5J7ia6G9dyUFgbQsOMENr93NgCm3Wfu8O_zWfMRh0YPV5dKvDMKI8W5b7MpgO6twMMWaJwxdtBnVDYc6Y69iroDl8BSWo32Rv",
    primary: true,
  },
  {
    handle: "@KabirStyles",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGHJKqHRCy9QsliLV9IfnsFRYymw1KyzO-A7dn-_BxDvZ8udWI4Vgk6irzi2ww-ty0XHJqJcpk7IGZCGuUq7or1Lp_3a0UmJ-lQ9RXdzGT-tDD3p2XdbfTGqEIKbVZ15cJJfspSSx3Zh-wogWnZii-eeMCJvQD3zysXB7kY6h6aIY98XiXzok3P0DmfwbZ0Ty1JC3Bx95UlGhN3a4rqJ1JPDII-zCDIluh2PZw6DoGESMOSwITWXBIvFNlBi1yzNGagBAaZTQcDkBn",
    primary: false,
  },
  {
    handle: "@Riya_Chic",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyQrzbYG8095NGM474lRVczEtV_hZr1IIR8k0MpfPO0xFIqD5fm6qJOpagywb0Rq3IRS1tTuTYxJncmD4kcuUn64vEAmj7QvXBoBC0Uy7aJZX3MtOcX39QibSV9DYESY2PDfsFSEtXcH_g-VoAz7MtSj0OnzY9v7fUcOgIBc7yJfVwtQEq47D-1YbTKQ9ANPO7x38cy-wcjpbVOYALj_iGfJCH2TbFPeKX9T9UtW-Be9jGICDL-OcYPDaG4xPJWgejoGRaPdquN68n",
    primary: false,
  },
  {
    handle: "@Arjun_Edit",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1taUdzEElYnMfEzvXx3QcJ6rE2PwbimVbnDyd2LS6hNI1K48ibN-9n3Ftc3iiZ41j0hamtqM3hsjyQOVw6FSKHNzfS7m621zMlEMal4daPydinbmnR-40iJdQG3s2Qp3I-cBl-IO02vuATOfv1Zarj8VaoAqGlT6m2hm0CFnbkN8Em0f6bf6ff5tcBBzfrJtciMyCwhSTvAd3H0IuoG7YOexzjMo1Mcl_P_ZTB5TcvEtSFJx0JJuyAUizzsQtgqU1Bj0nzUSqdi3f",
    primary: false,
  },
  {
    handle: "@PoojaLuxe",
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZmuAkPkhAhJiSUN_JHkjHOVnf4McRoSxBVpPr-EPE6zLKNfwg3ZNPKGxB0IsInH0ea9dL_aaY0Uhxev9HpWchJx4EVVrDqWc6_W7ZdmeT460w9dtjTg_980dos5ekpq7mKWxKPU8Ltl7qy3RPx1WRq8Fl7mZGibjZeDC2wzyiXZpJ9vDwrTiHyuHb54x9mOK4Lx0g3o_dknUJ8U3P97wHD-6ZxbD_8FsjFYz7RjEnFm1Vb8tF2B4hxIiypf-TKG4el_LPJBILITe-",
    primary: false,
  },
];

const fontFamily = "PlusJakartaSans_400Regular";
const fontBold = "PlusJakartaSans_700Bold";
const fontExtrabold = "PlusJakartaSans_800ExtraBold";

export default function DiscoveryHome() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [currentArea, setCurrentArea] = useState("Mumbai South");
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");

  const filteredAreas = AREAS.filter((a) =>
    a.toLowerCase().includes(locationSearch.toLowerCase())
  );

  const onExploreArea = useCallback(() => {
    router.replace("/(tabs)/heatmap");
  }, [router]);

  const onOccasionPress = useCallback(
    (occasion: string) => {
      router.push({
        pathname: "/(tabs)/stores",
        params: { occasion },
      });
    },
    [router]
  );

  return (
    <View
      className="flex-1 bg-background-light"
      style={{ paddingTop: insets.top }}
    >
      {/* Top bar: location selector + notification */}
      <View className="flex-row items-center px-5 pt-3 pb-2 gap-3 border-b border-zinc-100">
        <Pressable
          onPress={() => {
            setLocationSearch("");
            setShowLocationModal(true);
          }}
          className="flex-row items-center gap-3 flex-1"
        >
          <View className="w-8 h-8 rounded-full bg-primary/10 items-center justify-center">
            <MaterialIcons name="location-on" size={18} color="#e92063" />
          </View>
          <View className="flex-1">
            <Text
              className="text-[10px] uppercase tracking-widest text-slate-400"
              style={{ fontFamily: fontBold }}
            >
              Shopping in
            </Text>
            <View className="flex-row items-center gap-1">
              <Text
                className="text-base text-zinc-900"
                style={{ fontFamily: fontBold }}
                numberOfLines={1}
              >
                {currentArea}
              </Text>
              <MaterialIcons
                name="keyboard-arrow-down"
                size={20}
                color="#e92063"
              />
            </View>
          </View>
        </Pressable>
        <Pressable className="w-10 h-10 rounded-full bg-white items-center justify-center shadow-sm">
          <MaterialIcons name="notifications" size={24} color="#e92063" />
        </Pressable>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 24 + 80 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Search bar */}
        <View className="px-4 pt-4 pb-2">
          <View className="flex-row items-center h-12 pl-4 pr-4 rounded-full bg-white shadow-sm">
            <MaterialIcons name="search" size={20} color="rgba(233,32,99,0.6)" />
            <TextInput
              className="flex-1 ml-3 text-sm text-zinc-800"
              placeholder="Search vibes, festivals, or styles..."
              placeholderTextColor="#a1a1aa"
              style={{ fontFamily }}
            />
            <Pressable>
              <MaterialIcons name="photo-camera" size={22} color="#e92063" />
            </Pressable>
          </View>
        </View>

        {/* Celebrate in Style */}
        <View className="mt-6">
          <View className="px-4 flex-row items-center justify-between mb-4">
            <Text
              className="text-xl tracking-tight text-zinc-900"
              style={{ fontFamily: fontExtrabold }}
            >
              Celebrate in Style
            </Text>
            <Text
              className="text-xs font-bold text-primary"
              style={{ fontFamily: fontBold }}
            >
              View All
            </Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8 }}
            className="gap-5"
          >
            {FESTIVALS.map((f) => (
              <Pressable
                key={f.label}
                onPress={() => onOccasionPress(f.label)}
                className="items-center gap-2 mr-5 active:opacity-75"
              >
                <View className="w-20 h-20 rounded-full p-1 bg-primary">
                  <View className="flex-1 rounded-full overflow-hidden border-2 border-white">
                    <Image
                      source={{ uri: f.uri }}
                      className="w-full h-full"
                      resizeMode="cover"
                    />
                  </View>
                </View>
                <Text
                  className="text-xs font-bold text-zinc-900"
                  style={{ fontFamily: fontBold }}
                >
                  {f.label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Shop the Mood */}
        <View className="mt-8 px-4">
          <View className="flex-row items-center justify-between mb-4">
            <Text
              className="text-xl tracking-tight text-zinc-900"
              style={{ fontFamily: fontExtrabold }}
            >
              Shop the Mood
            </Text>
            <MaterialIcons name="grid-view" size={22} color="#a1a1aa" />
          </View>
          <View className="flex-row gap-4">
            {VIBE_CARDS.map((v) => (
              <Pressable
                key={v.title}
                className="flex-1 aspect-[3/4] rounded-xl overflow-hidden active:opacity-85"
                onPress={() => onOccasionPress(v.occasion)}
              >
                <Image
                  source={{ uri: v.uri }}
                  className="absolute inset-0 w-full h-full"
                  resizeMode="cover"
                />
                <View className="absolute inset-0 bg-black/40" />
                <View className="absolute bottom-4 left-4 right-4">
                  <Text
                    className="text-lg font-bold text-white"
                    style={{ fontFamily: fontBold }}
                  >
                    {v.title}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        {/* The Hotlist */}
        <View className="mt-8 px-4">
          <View className="rounded-xl overflow-hidden border border-primary/20 bg-primary/5">
            <View className="p-6">
              <View className="flex-row items-center justify-between mb-2">
                <Text
                  className="text-xl tracking-tight text-zinc-900"
                  style={{ fontFamily: fontExtrabold }}
                >
                  The Hotlist
                </Text>
                <View className="px-2 py-1 rounded-full bg-primary">
                  <Text
                    className="text-[10px] font-bold text-white uppercase"
                    style={{ fontFamily: fontBold }}
                  >
                    Live Heatmap
                  </Text>
                </View>
              </View>
              <Text
                className="text-sm text-zinc-600 mb-6"
                style={{ fontFamily }}
              >
                Real-time style pulse in your city. See what's trending where.
              </Text>
              <View className="h-48 rounded-xl overflow-hidden bg-zinc-200">
                <Image
                  source={{ uri: MAP_TEASER_URL }}
                  className="absolute inset-0 w-full h-full opacity-40"
                  resizeMode="cover"
                />
                <View className="absolute top-1/4 left-1/3 w-6 h-6 rounded-full bg-primary/40" />
                <View className="absolute bottom-1/3 right-1/4 w-8 h-8 rounded-full bg-saffron/40" />
                <View className="absolute top-1/2 right-1/2 w-4 h-4 rounded-full bg-primary/40" />
                <View className="absolute bottom-4 left-4 right-4 flex-row items-center justify-between">
                  <View className="flex-row items-center gap-2 bg-white/90 px-3 py-1.5 rounded-full">
                    <MaterialIcons name="location-on" size={14} color="#e92063" />
                    <Text
                      className="text-[10px] font-bold text-zinc-800"
                      style={{ fontFamily: fontBold }}
                    >
                      {currentArea}
                    </Text>
                  </View>
                  <Pressable
                    onPress={onExploreArea}
                    className="bg-primary px-3 py-1.5 rounded-full"
                  >
                    <Text
                      className="text-[10px] font-bold text-white"
                      style={{ fontFamily: fontBold }}
                    >
                      Explore Area
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Trending Creators */}
        <View className="mt-8 px-4">
          <Text
            className="text-xl tracking-tight text-zinc-900 mb-4"
            style={{ fontFamily: fontExtrabold }}
          >
            Trending Creators
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 16, paddingBottom: 16 }}
          >
            {CREATORS.map((c) => (
              <View key={c.handle} className="items-center gap-2">
                <View
                  className={cn(
                    "w-14 h-14 rounded-full overflow-hidden border-2",
                    c.primary ? "border-primary" : "border-primary/20"
                  )}
                >
                  <Image
                    source={{ uri: c.uri }}
                    className="w-full h-full"
                    resizeMode="cover"
                  />
                </View>
                <Text
                  className="text-[10px] text-zinc-700"
                  style={{ fontFamily: "PlusJakartaSans_500Medium" }}
                >
                  {c.handle}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Location picker modal */}
      <Modal
        visible={showLocationModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowLocationModal(false)}
      >
        <Pressable
          className="flex-1 justify-end bg-black/40"
          onPress={() => setShowLocationModal(false)}
        >
          <Pressable
            className="bg-white rounded-t-3xl pt-4"
            style={{ paddingBottom: insets.bottom + 24 }}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Handle */}
            <View className="w-10 h-1 bg-slate-200 rounded-full self-center mb-4" />

            {/* Title row */}
            <View className="px-5 mb-4 flex-row items-center justify-between">
              <Text
                className="text-lg font-bold text-zinc-900"
                style={{ fontFamily: fontBold }}
              >
                Choose Location
              </Text>
              <Pressable
                onPress={() => setShowLocationModal(false)}
                className="w-8 h-8 rounded-full bg-zinc-100 items-center justify-center"
              >
                <MaterialIcons name="close" size={18} color="#64748b" />
              </Pressable>
            </View>

            {/* Search bar */}
            <View className="mx-5 mb-4 flex-row items-center h-12 px-4 bg-zinc-50 border border-zinc-200 rounded-full gap-3">
              <MaterialIcons name="search" size={20} color="#e92063" />
              <TextInput
                className="flex-1 text-sm text-zinc-800"
                placeholder="Search area or city..."
                placeholderTextColor="#94a3b8"
                value={locationSearch}
                onChangeText={setLocationSearch}
                autoFocus
                style={{ fontFamily }}
              />
              {locationSearch.length > 0 && (
                <Pressable onPress={() => setLocationSearch("")}>
                  <MaterialIcons name="cancel" size={18} color="#94a3b8" />
                </Pressable>
              )}
            </View>

            {/* Use current location shortcut */}
            <Pressable
              className="mx-5 mb-2 flex-row items-center gap-3 py-3 border-b border-zinc-100"
              onPress={() => {
                setCurrentArea("Current Location");
                setShowLocationModal(false);
              }}
            >
              <View className="w-9 h-9 rounded-full bg-primary/10 items-center justify-center">
                <MaterialIcons name="my-location" size={18} color="#e92063" />
              </View>
              <View>
                <Text
                  className="text-sm font-bold text-primary"
                  style={{ fontFamily: fontBold }}
                >
                  Use current location
                </Text>
                <Text
                  className="text-[11px] text-slate-400"
                  style={{ fontFamily }}
                >
                  Detect automatically
                </Text>
              </View>
            </Pressable>

            {/* Area list */}
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={{ maxHeight: 300 }}
              keyboardShouldPersistTaps="always"
            >
              {filteredAreas.map((area) => (
                <Pressable
                  key={area}
                  onPress={() => {
                    setCurrentArea(area);
                    setShowLocationModal(false);
                  }}
                  className="px-5 py-4 flex-row items-center justify-between border-b border-zinc-50"
                >
                  <View className="flex-row items-center gap-3">
                    <View className="w-8 h-8 rounded-full bg-zinc-100 items-center justify-center">
                      <MaterialIcons
                        name="location-on"
                        size={16}
                        color="#94a3b8"
                      />
                    </View>
                    <Text
                      className="text-base text-zinc-800"
                      style={{ fontFamily }}
                    >
                      {area}
                    </Text>
                  </View>
                  {currentArea === area && (
                    <MaterialIcons name="check" size={20} color="#e92063" />
                  )}
                </Pressable>
              ))}
              {filteredAreas.length === 0 && (
                <View className="py-8 items-center">
                  <Text
                    className="text-sm text-slate-400"
                    style={{ fontFamily }}
                  >
                    No areas found
                  </Text>
                </View>
              )}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
