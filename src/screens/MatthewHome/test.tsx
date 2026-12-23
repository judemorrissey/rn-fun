import * as React from 'react';
import {render} from '@testing-library/react-native';

import MatthewHome from './';

it('renders correctly', async () => {
  await render(<MatthewHome />);
});
