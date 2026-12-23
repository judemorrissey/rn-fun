import type {MockLink} from '@apollo/client/testing';

import * as React from 'react';
import {render} from '@testing-library/react-native';
import {MockedProvider} from '@apollo/client/testing/react';

import {GraphqlExample} from './GraphqlExample';

const mocks: MockLink.MockedResponse[] = [];

it('renders correctly', async () => {
  await render(
    <MockedProvider mocks={mocks}>
      <GraphqlExample />
    </MockedProvider>,
  );
});
