import * as React from 'react';
import {render} from '@testing-library/react-native';

import JudeHome from './';

it('renders correctly', async () => {
  await render(<JudeHome />);
});
