import React, { useCallback, useEffect, useState } from 'react';

// third party libraries
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// internal imports
import CategoryForm from '../categoryForm/CategoryForm';
import { RootStackParamList } from '../../../interface/RootStackParamList.interface';

// interface
interface FormData {
  [key: string]: any;
}
const FormComponent = ({ category,handleTopup }: any) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [formData, setFormData] = useState<FormData>({});
  const [amount,setAmount]= useState(0)
  const [apiResponse, setApiResponse] = useState(null);
  const [apiError, setApiError] = useState(null);

  const handleInputChange = (category: string | number, fieldName: any, value: any) => {
    setFormData(prevData => ({
      ...prevData,
      [category]: {
        ...prevData[category],
        [fieldName]: value,
        amount: amount,
      },
    }));
  };

  const handleApiSuccess = (response: any) => {
    setApiResponse(response);
  };

  const handleApiError = (error: any) => {
    setApiError(error);
  };

  const resetFormData = useCallback(() => {

    // setFormData({});
  }, []);
  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', resetFormData);
    return unsubscribe;
  }, [navigation, resetFormData]);
  return (
    <CategoryForm
      key={category}
      category={category}
      formData={formData[category] || {}}
      onInputChange={handleInputChange}
      onApiSuccess={handleApiSuccess}
      onApiError={handleApiError}
      handleTopup={handleTopup}
      setFormData={setFormData}
      setAmount={setAmount}
    />
  );
};

export default FormComponent;
