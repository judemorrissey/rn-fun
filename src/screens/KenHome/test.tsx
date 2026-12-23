import * as React from 'react';
import {render} from '@testing-library/react-native';

import KenHome from './';

it('renders correctly', async () => {
  await render(<KenHome />);
});
