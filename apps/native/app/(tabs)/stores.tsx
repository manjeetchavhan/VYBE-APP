import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const fontFamily = "PlusJakartaSans_400Regular";
const fontBold = "PlusJakartaSans_700Bold";
const fontExtrabold = "PlusJakartaSans_800ExtraBold";

const SCREEN_WIDTH = Dimensions.get("window").width;
// 16px horizontal padding on each side in the outer ScrollView
const CARD_WIDTH = SCREEN_WIDTH - 32;

const ALL_STORES = [
  {
    id: "superkicks",
    name: "Superkicks",
    tags: ["Sneakers", "Streetwear"],
    rating: "4.8",
    hotSpot: true,
    area: "Mumbai & Delhi",
    occasions: ["Streetwear"],
    images: [
      require("../../assets/images/superkicks/Mum_1.jpg"),
      require("../../assets/images/superkicks/Mum_4.jpg"),
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../assets/images/superkicks/BL-2_cb81a33b-9ab8-44bf-831b-15bece53f3f0.jpg"),
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../assets/images/superkicks/15_380fbce9-93b1-43df-ba06-0041ea227cc3_1024x1024.jpg"),
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../assets/images/superkicks/4_70bedc9b-78ec-4020-8911-f55b9a867196_1024x1024.jpg"),
    ],
  },
  {
    id: "bluorng",
    name: "Bluorng",
    tags: ["Urban Fashion", "Contemporary"],
    rating: "4.7",
    hotSpot: false,
    area: "Gurugram",
    occasions: ["Streetwear"],
    images: [
      require("../../assets/images/bluorng/ggn_store_bluorng.jpg"),
      require("../../assets/images/bluorng/BLUORNG01333.jpg"),
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../assets/images/bluorng/BLUORNG01009_937f737c-b67e-4bf8-afce-b4a8370a6606.jpg"),
      require("../../assets/images/bluorng/IMG_7768.jpg"),
      require("../../assets/images/bluorng/IMG_7729.jpg"),
      require("../../assets/images/bluorng/i99i9i2.jpg"),
    ],
  },
  {
    id: "sabyasachi",
    name: "Sabyasachi",
    tags: ["Luxury Bridal", "Heritage"],
    rating: "4.9",
    hotSpot: true,
    area: "Mumbai & Delhi",
    occasions: ["Weddings", "Navratri", "Diwali"],
    images: [
      require("../../assets/images/sabyasachi-mukherjee/221009_SABYASACHI15551.jpg"),
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../assets/images/sabyasachi-mukherjee/Featured-Sabyasachi-Approved-Profile-Image-High-res.jpg"),
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../assets/images/sabyasachi-mukherjee/SabyasachiNYC_Web+(9a).jpg"),
      require("../../assets/images/sabyasachi-mukherjee/1000s.jpg"),
    ],
  },
  {
    id: "manish-malhotra",
    name: "Manish Malhotra",
    tags: ["Couture", "Bollywood Chic"],
    rating: "4.9",
    hotSpot: false,
    area: "Mumbai & Delhi",
    occasions: ["Weddings", "Navratri", "Diwali"],
    images: [
      require("../../assets/images/manish-malhotra/Manish_Malhotra.jpg"),
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../assets/images/manish-malhotra/Manish_Malhotra_Kriti_Sanon_2.jpg"),
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../assets/images/manish-malhotra/16-62a286cfe93441b78bd703201175266c.jpeg"),
    ],
  },
  {
    id: "falguni-shane",
    name: "Falguni Shane Peacock",
    tags: ["Avant-Garde", "Embellished"],
    rating: "4.8",
    hotSpot: false,
    area: "Mumbai",
    occasions: ["Weddings", "Navratri", "Diwali"],
    images: [
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../assets/images/fanguni-shane-peacock/Falguni-Shane-Peacock-at-India-Couture-Week-2020-10.jpg"),
      require("../../assets/images/fanguni-shane-peacock/lehenga-sets-nav.jpg"),
    ],
  },
  {
    id: "creepdog-crew",
    name: "Creepdog Crew",
    tags: ["Graphic Art", "Indie Brand"],
    rating: "4.7",
    hotSpot: false,
    area: "Delhi",
    occasions: ["Streetwear"],
    images: [
      require("../../assets/images/creepdog-crew/20230508-cdc.jpg"),
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../assets/images/creepdog-crew/4_ed17ff95-e887-4dbb-92bd-6784052fb083.jpg"),
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../assets/images/creepdog-crew/image-9-pr-sixteen_nine.jpg"),
    ],
  },
  {
    id: "ritu-kumar",
    name: "Ritu Kumar",
    tags: ["Traditional", "Timeless Ethnic"],
    rating: "4.8",
    hotSpot: false,
    area: "Pan India",
    occasions: ["Weddings", "Navratri", "Diwali"],
    images: [
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../assets/images/ritu-kumar/1558002736_ApABT_img-0460jpg.jpeg"),
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../assets/images/ritu-kumar/1558002766_3xhCy_img-0464jpg.jpeg"),
    ],
  },
];

const OCCASION_ICONS: Record<string, string> = {
  Diwali: "local-fire-department",
  Navratri: "music-note",
  Weddings: "favorite",
  Streetwear: "skateboarding",
};

export default function OccasionStores() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { occasion } = useLocalSearchParams<{ occasion: string }>();
  const [activeIndices, setActiveIndices] = useState<Record<string, number>>(
    {}
  );

  const occasionLabel = occasion ?? "All";

  const stores =
    occasionLabel === "All"
      ? ALL_STORES
      : ALL_STORES.filter((s) => s.occasions.includes(occasionLabel));

  const onBack = useCallback(() => {
    router.back();
  }, [router]);

  const iconName =
    (OCCASION_ICONS[occasionLabel] as keyof typeof MaterialIcons.glyphMap) ??
    "storefront";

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
        <View className="flex-row items-center gap-2">
          <View className="w-7 h-7 rounded-full bg-primary/10 items-center justify-center">
            <MaterialIcons name={iconName} size={16} color="#e92063" />
          </View>
          <Text
            className="text-lg font-bold tracking-tight text-zinc-900"
            style={{ fontFamily: fontBold }}
          >
            {occasionLabel}
          </Text>
        </View>
        <View className="w-10" />
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 20,
          paddingBottom: 32 + insets.bottom,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Count badge */}
        <View className="flex-row items-center justify-between mb-5">
          <Text
            className="text-2xl text-zinc-900"
            style={{ fontFamily: fontExtrabold }}
          >
            Shops for{" "}
            <Text className="text-primary">{occasionLabel}</Text>
          </Text>
          <View className="bg-primary/10 px-3 py-1 rounded-full">
            <Text
              className="text-xs font-bold text-primary"
              style={{ fontFamily: fontBold }}
            >
              {stores.length} stores
            </Text>
          </View>
        </View>

        {/* Store cards */}
        <View className="gap-4">
          {stores.map((store) => {
            const activeIndex = activeIndices[store.id] ?? 0;
            return (
              <Pressable
                key={store.id}
                className="bg-white rounded-2xl overflow-hidden border border-primary/5 shadow-sm active:opacity-90"
              >
                {/* Image carousel */}
                <View
                  style={{ width: CARD_WIDTH, height: 176 }}
                  className="bg-zinc-100"
                >
                  <ScrollView
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    scrollEventThrottle={16}
                    onMomentumScrollEnd={(e) => {
                      const index = Math.round(
                        e.nativeEvent.contentOffset.x / CARD_WIDTH
                      );
                      setActiveIndices((prev) => ({
                        ...prev,
                        [store.id]: index,
                      }));
                    }}
                    style={{ width: CARD_WIDTH, height: 176 }}
                  >
                    {store.images.map((img, i) => (
                      <Image
                        key={i}
                        source={img}
                        style={{ width: CARD_WIDTH, height: 176 }}
                        resizeMode="cover"
                      />
                    ))}
                  </ScrollView>

                  {/* Heart / save — top left (outside ScrollView so it stays fixed) */}
                  <Pressable className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/90 items-center justify-center shadow-sm">
                    <MaterialIcons
                      name="favorite-border"
                      size={16}
                      color="#e92063"
                    />
                  </Pressable>

                  {/* Hot Spot or rating badge — top right */}
                  {store.hotSpot ? (
                    <View className="absolute top-3 right-3 bg-primary px-2.5 py-1 rounded-full flex-row items-center gap-1">
                      <MaterialIcons
                        name="local-fire-department"
                        size={12}
                        color="white"
                      />
                      <Text
                        className="text-[10px] font-bold text-white uppercase"
                        style={{ fontFamily: fontBold }}
                      >
                        Hot Spot
                      </Text>
                    </View>
                  ) : (
                    <View className="absolute top-3 right-3 flex-row items-center gap-1 bg-white/90 px-2 py-1 rounded-full shadow-sm">
                      <MaterialIcons name="star" size={12} color="#e92063" />
                      <Text
                        className="text-[10px] font-bold text-zinc-800"
                        style={{ fontFamily: fontBold }}
                      >
                        {store.rating}
                      </Text>
                    </View>
                  )}

                  {/* Dot indicators — bottom center */}
                  {store.images.length > 1 && (
                    <View className="absolute bottom-2.5 left-0 right-0 flex-row justify-center items-center gap-1">
                      {store.images.map((_, i) => (
                        <View
                          key={i}
                          style={{
                            height: 5,
                            width: activeIndex === i ? 16 : 5,
                            borderRadius: 3,
                            backgroundColor:
                              activeIndex === i
                                ? "white"
                                : "rgba(255,255,255,0.45)",
                          }}
                        />
                      ))}
                    </View>
                  )}
                </View>

                {/* Store info */}
                <View className="p-4">
                  {/* Name row */}
                  <Text
                    className="text-base font-bold text-zinc-900 mb-1"
                    style={{ fontFamily: fontBold }}
                  >
                    {store.name}
                  </Text>

                  {/* Area */}
                  <View className="flex-row items-center gap-1 mb-3">
                    <MaterialIcons
                      name="location-on"
                      size={12}
                      color="#94a3b8"
                    />
                    <Text
                      className="text-[11px] text-slate-400"
                      style={{ fontFamily }}
                    >
                      {store.area}
                    </Text>
                  </View>

                  {/* Tags */}
                  <View className="flex-row flex-wrap gap-2 mb-3">
                    {store.tags.map((tag) => (
                      <View
                        key={tag}
                        className="bg-primary/8 border border-primary/15 px-2.5 py-1 rounded-full"
                      >
                        <Text
                          className="text-[10px] font-bold text-primary"
                          style={{ fontFamily: fontBold }}
                        >
                          {tag}
                        </Text>
                      </View>
                    ))}
                  </View>

                  {/* Occasion pills */}
                  <View className="flex-row flex-wrap gap-2 mb-4">
                    {store.occasions.map((occ) => (
                      <View
                        key={occ}
                        className="bg-zinc-100 px-2.5 py-1 rounded-full"
                      >
                        <Text
                          className="text-[10px] text-zinc-500"
                          style={{ fontFamily }}
                        >
                          {occ}
                        </Text>
                      </View>
                    ))}
                  </View>

                  {/* Single CTA */}
                  <Pressable className="w-full bg-primary py-3 rounded-full items-center justify-center flex-row gap-2 shadow-sm active:opacity-90">
                    <MaterialIcons name="storefront" size={16} color="white" />
                    <Text
                      className="text-sm font-bold text-white"
                      style={{ fontFamily: fontBold }}
                    >
                      View Store
                    </Text>
                  </Pressable>
                </View>
              </Pressable>
            );
          })}
        </View>

        {stores.length === 0 && (
          <View className="items-center justify-center py-20">
            <MaterialIcons name="storefront" size={48} color="#e2e8f0" />
            <Text
              className="text-zinc-400 mt-4 text-center"
              style={{ fontFamily }}
            >
              No stores found for this occasion yet.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
