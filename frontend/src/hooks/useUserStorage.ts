import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

// The stored value is read during the first render, so the save effect can never
// overwrite it with the default.
export function useUserStorage<T>(
  uid: string,
  name: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>] {
  const storageKey = `${name}_${uid}`;

  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? (JSON.parse(raw) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(value));
    } catch {
      // Storage can be unavailable (private mode); keep the in-memory value.
    }
  }, [storageKey, value]);

  return [value, setValue];
}
