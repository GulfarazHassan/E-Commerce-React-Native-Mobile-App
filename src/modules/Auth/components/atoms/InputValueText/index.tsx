import React, { FC } from 'react';
import { TextInputContainer } from './styles';

interface InputValueTextProps {
  placeholder: string;
}

const InputValueText: FC<InputValueTextProps> = ({ placeholder }) => {
  return <TextInputContainer placeholder={placeholder} />;
};

export default InputValueText;
