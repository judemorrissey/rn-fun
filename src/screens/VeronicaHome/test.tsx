import * as React from 'react';
import {render} from '@testing-library/react-native';

import VeronicaHome from './';

it('renders correctly', async () => {
  await render(<VeronicaHome />);
});
