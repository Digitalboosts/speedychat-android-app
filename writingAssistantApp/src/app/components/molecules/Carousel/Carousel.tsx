import React, { useRef, useState, useEffect } from "react";
import { FlatList, View, TouchableOpacity, Image } from "react-native";

// third party libraries
import { responsiveWidth } from "react-native-responsive-dimensions";

// internal imports
import { CarouselStyle } from "./Carousel.style";

interface CarouselProps {
    adSlider: { _id: string; image_url: string; target_url: string }[];
    handleCTA: (url: string) => void;
}

export const Carousel = React.memo(({ adSlider, handleCTA }: CarouselProps) => {
    const flatlistRef = useRef<FlatList<any>>(null);
    const screenWidth = responsiveWidth(94);
    const [activeIndex, setActiveIndex] = useState(0);

    const handleInterval = () => {
        if (adSlider?.length > 1) {
            setActiveIndex((prevIndex) => {
                const nextIndex = prevIndex === adSlider?.length - 1 ? 0 : prevIndex + 1;
                flatlistRef?.current?.scrollToIndex({
                    index: nextIndex,
                    animated: true,
                });
                return nextIndex;
            });
        }
    };

    useEffect(() => {
        const interval = setInterval(handleInterval, 2000);
        return () => clearInterval(interval);
    }, [adSlider]);

    const getItemLayout = (_: any, index: number) => ({
        length: screenWidth,
        offset: screenWidth * index,
        index,
    });

    const renderItem = ({ item }: { item: { _id: string; image_url: string; target_url: string } }) => {
        return (
            <TouchableOpacity onPress={() => handleCTA(item.target_url)}>
                <Image
                    source={{ uri: item.image_url }}
                    style={CarouselStyle.image}
                />
            </TouchableOpacity>
        );
    };

    const handleScroll = (event: any) => {
        const contentOffsetX = event.nativeEvent.contentOffset.x;
        const index = Math.round(contentOffsetX / screenWidth);
        setActiveIndex(index);
    };

    const renderDotIndicators = () => {
        if (!adSlider || !Array.isArray(adSlider)) {
            return null;
        }

        return adSlider.map((_, index) => (
            <View
                key={index}
                style={{
                    backgroundColor: activeIndex === index ? "#42ccb4" : "#D3D3D3",
                    height: 9,
                    width: 9,
                    borderRadius: 5,
                    marginHorizontal: 6,
                }}
            />
        ));
    };

    return (
        <View>
            <FlatList
                data={adSlider}
                ref={flatlistRef}
                getItemLayout={getItemLayout}
                renderItem={renderItem}
                keyExtractor={(item) => item._id}
                horizontal={true}
                pagingEnabled={true}
                onScroll={handleScroll}
                showsHorizontalScrollIndicator={false}
            />
            <View style={CarouselStyle.dot}>{adSlider?.length >= 2  && renderDotIndicators()}</View>

        </View>
    );
});
