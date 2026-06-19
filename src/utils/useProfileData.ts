import { useState, useEffect } from 'react';

const DP_KEY = 'premium_peer_review_dp';
const BG_KEY = 'premium_peer_review_bg';

export function useProfileData() {
  const [dp, setDp] = useState<string | null>(() => localStorage.getItem(DP_KEY));
  const [bg, setBg] = useState<string | null>(() => localStorage.getItem(BG_KEY));

  useEffect(() => {
    const handleStorageChange = () => {
      setDp(localStorage.getItem(DP_KEY));
      setBg(localStorage.getItem(BG_KEY));
    };

    window.addEventListener('profileDataChanged', handleStorageChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('profileDataChanged', handleStorageChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const saveProfileData = (newDp: string | null, newBg: string | null) => {
    if (newDp) localStorage.setItem(DP_KEY, newDp);
    else localStorage.removeItem(DP_KEY);

    if (newBg) localStorage.setItem(BG_KEY, newBg);
    else localStorage.removeItem(BG_KEY);

    setDp(newDp);
    setBg(newBg);
    window.dispatchEvent(new Event('profileDataChanged'));
  };

  return { dp, bg, saveProfileData };
}
