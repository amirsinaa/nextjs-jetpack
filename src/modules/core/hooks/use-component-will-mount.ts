import { useState } from 'react';

export default function useComponentWillMount(callback: () => void) {
  useState(() => {
    callback();
    return null;
  });
}
