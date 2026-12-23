import * as React from 'react';
import {fireEvent, render} from '@testing-library/react-native';

import Button from '.';

it('renders correctly', async () => {
  await render(<Button />);
});

it('executes the onPress callback function when pressed', async () => {
  const mockOnPress = jest.fn();
  const {getByTestId} = await render(<Button onPress={mockOnPress} />);
  const button = getByTestId('button');

  await fireEvent.press(button);

  expect(mockOnPress).toHaveBeenCalled();

  await fireEvent.press(button);
  expect(mockOnPress).toHaveBeenCalledTimes(2);
});
