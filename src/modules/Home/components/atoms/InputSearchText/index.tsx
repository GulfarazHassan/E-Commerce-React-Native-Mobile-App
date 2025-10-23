import React, { FC } from 'react';
import { TextInputContainer } from './styles';

interface InputSearchTextProps {
  placeholder: string;
}

const InputSearchText: FC<InputSearchTextProps> = ({ placeholder }) => {
  return <TextInputContainer placeholder={placeholder} />;
};

export default InputSearchText;
