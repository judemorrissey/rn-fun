import * as React from 'react';
import {render} from '@testing-library/react-native';

import SemaHome from './';

it('renders correctly', async () => {
  await render(<SemaHome />);
});
