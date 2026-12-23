import * as React from 'react';
import {fireEvent, render} from '@testing-library/react-native';

import TriplePressButton from './';

it('renders correctly', async () => {
  await render(<TriplePressButton />);
});

it('executes the onPress callback on the third press within a threshold', async () => {
  const mockOnPress = jest.fn();
  const {getByTestId} = await render(
    <TriplePressButton onPress={mockOnPress} />,
  );
  const button = getByTestId('button');

  await fireEvent.press(button);
  expect(mockOnPress).not.toHaveBeenCalled();
  await fireEvent.press(button);
  expect(mockOnPress).not.toHaveBeenCalled();
  await fireEvent.press(button);
  expect(mockOnPress).toHaveBeenCalledTimes(1);
});
