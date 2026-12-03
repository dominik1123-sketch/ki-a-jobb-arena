import { useEffect, useState } from "react";

const KEY = "kiajobb_my_name";
const EVT = "my-name-change";

export function useMyName(): [string, (n: string) => void] {
  const [name, setName] = useState("");
  useEffect(() => {
    const read = () => setName(localStorage.getItem(KEY) ?? "");
    read();
    window.addEventListener(EVT, read);
    return () => window.removeEventListener(EVT, read);
  }, []);
  const save = (n: string) => {
    if (n) localStorage.setItem(KEY, n); else localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(EVT));
  };
  return [name, save];
}
