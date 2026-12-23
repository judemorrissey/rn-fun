import * as React from 'react';
import {render} from '@testing-library/react-native';
import BlaireHome from './BlaireHome';

it('renders correctly', async () => {
  await render(<BlaireHome />);
});
