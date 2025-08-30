import React from 'react';
import { TextInput } from 'react-native';
import styles from './TextInputStyles';

const CustomTextInput = ({ placeholder, style, ...rest }) => {
  return (
    <TextInput
      style={[styles.input, style]}
      placeholder={placeholder}
      placeholderTextColor="#868686ff" // Aquí defines el color global del placeholder
      {...rest}
    />
  );
};

export default CustomTextInput;