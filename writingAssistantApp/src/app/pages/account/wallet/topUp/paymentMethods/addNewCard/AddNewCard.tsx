import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity} from 'react-native';
import {HeaderTwo} from '../../../../../../components/atoms/headerTwo/HeaderTwo';
import {AddNewCardStyle} from './AddNewCard.style';

export default function AddNewCard() {
  const [isFormValid, setIsFormValid] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [nameOnCard, setNameOnCard] = useState('');
  const [cardNickname, setCardNickname] = useState('');

  const handleCardNumberChange = text => {
    // Format card number with spaces after every 4 digits
    const formattedCardNumber = text
      .replace(/[^0-9]/g, '')
      .replace(/(.{4})/g, '$1 ')
      .trim();
    setCardNumber(formattedCardNumber);
    validateForm();
  };

  const handleExpiryChange = text => {
    // Remove any non-numeric characters and ensure the length is 5
    const formattedExpiry = text.replace(/[^0-9]/g, '').slice(0, 5);
    // Add a forward slash after the second character (month)
    const formattedExpiryWithSlash = formattedExpiry.replace(/(.{2})/, '$1/');
    setExpiry(formattedExpiryWithSlash);
    validateForm();
  };

  const handleCvvChange = text => {
    // Remove any non-numeric characters and ensure the length is 3
    const formattedCvv = text.replace(/[^0-9]/g, '').slice(0, 3);
    setCvv(formattedCvv);
    validateForm();
  };

  const handleNameOnCardChange = text => {
    setNameOnCard(text);
    validateForm();
  };

  const handleCardNicknameChange = text => {
    setCardNickname(text);
    validateForm();
  };

  const validateForm = () => {
    // Validate if all fields are filled and perform additional checks
    const isCardNumberValid = /^[0-9]{4} [0-9]{4} [0-9]{4} [0-9]{4}$/.test(
      cardNumber,
    );
    const isExpiryValid = /^((0[1-9])|(1[0-2]))\/([0-9]{2})$/.test(expiry);
    const isCvvValid = /^[0-9]{3,4}$/.test(cvv);

    setIsFormValid(
      isCardNumberValid &&
        isExpiryValid &&
        isCvvValid &&
        nameOnCard.trim() !== '' &&
        cardNickname.trim() !== '',
    );
  };

  const handleAddCard = () => {
    // Handle adding the card here
    console.log('Adding card...');
  };

  return (
    <View style={AddNewCardStyle.container}>
      <View style={AddNewCardStyle.heading}>
        <HeaderTwo heading="Add New Card" />
      </View>
      <View>
        <TextInput
          style={AddNewCardStyle.input}
          placeholder="Card Number"
          onChangeText={handleCardNumberChange}
          value={cardNumber}
          keyboardType="numeric"
          maxLength={19}
        />
        <View style={AddNewCardStyle.twoColumn}>
          <TextInput
            style={AddNewCardStyle.inputHalf1}
            placeholder="Valid Through (MM/YY)"
            onChangeText={handleExpiryChange}
            value={expiry}
            keyboardType="numeric"
            maxLength={5}
          />
          <TextInput
            style={AddNewCardStyle.inputHalf2}
            placeholder="CVV"
            onChangeText={handleCvvChange}
            value={cvv}
            keyboardType="numeric"
            maxLength={4}
          />
        </View>
        <TextInput
          style={AddNewCardStyle.input}
          placeholder="Name on Card"
          onChangeText={handleNameOnCardChange}
          value={nameOnCard}
          keyboardType="default"
        />
        <TextInput
          style={AddNewCardStyle.input}
          placeholder="Card Nickname (for easy identification)"
          onChangeText={handleCardNicknameChange}
          value={cardNickname}
          keyboardType="default"
        />
      </View>

      <Text>I agree to tokenize my card details with card network (e.g. Visa, Mastercard, Rupay, etc. for future payments)</Text>

      <TouchableOpacity
        style={
          isFormValid
            ? AddNewCardStyle.addButtonActive
            : AddNewCardStyle.addButtonInactive
        }
        onPress={handleAddCard}
        disabled={!isFormValid}>
        <Text style={AddNewCardStyle.addButtonText}>Add & Secure Card</Text>
      </TouchableOpacity>
    </View>
  );
}
