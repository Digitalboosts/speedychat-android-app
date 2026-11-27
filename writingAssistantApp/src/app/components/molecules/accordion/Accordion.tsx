import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Animated, Easing } from 'react-native';

// third party libraries
import { useSelector } from 'react-redux';
import Entypo from 'react-native-vector-icons/Entypo';

// internal imports
import { AccordionStyle } from './Accordion.style';

interface AccordionProps {
  id?: any;
  question: string;
  answer: string;
}
const Accordion = ({ id, question, answer }: AccordionProps) => {
  const [isExpanded, setExpanded] = useState(false);
  const rotateValue = new Animated.Value(0);
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  const toggleAccordion = () => {
    setExpanded(!isExpanded);

    Animated.timing(rotateValue, {
      toValue: isExpanded ? 0 : 1,
      duration: 300,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();
  };

  const rotateArrow = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <View
      key={id}
      style={
        darkMode === false
          ? AccordionStyle.accordionContainer
          : AccordionStyle.accordionContainerDark
      }>
      <TouchableOpacity onPress={toggleAccordion}>
        <View style={AccordionStyle.accordionQuestionBox}>
          <Text
            style={
              darkMode === false
                ? AccordionStyle.accordionQuestionText
                : AccordionStyle.accordionQuestionTextDark
            }>
            {question}
          </Text>
          <Animated.View style={{ transform: [{ rotate: rotateArrow }] }}>
            <Text style={darkMode === false ? AccordionStyle.expendIcon : AccordionStyle.expendIconDark}>{isExpanded ? <Entypo name='minus' size={16} color={darkMode == false ? "#1e1e1e1" : "#ffffff"} /> : '+'}</Text>
          </Animated.View>
        </View>
      </TouchableOpacity>

      {isExpanded && (
        <Animated.View style={AccordionStyle.accordionAnswerBox}>
          <Text
            style={
              darkMode === false
                ? AccordionStyle.accordionAnswerText
                : AccordionStyle.accordionAnswerTextDark
            }>
            {answer}
          </Text>
        </Animated.View>
      )}
    </View>
  );
};

export default Accordion;
