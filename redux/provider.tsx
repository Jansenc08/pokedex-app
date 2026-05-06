// 'use client' needed because Redux uses React context
'use client';

import { Provider } from 'react-redux';
import { store } from './store';

export default function ReduxProvider({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
