import { createContext, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * False after a full page load or when going back, where the browser handles the
 * scrolling. App provides it: inside a <Routes location> useNavigationType always
 * says Pop.
 */
export const FollowedLinkContext = createContext(false);

/** Follows links like /glossary/#outs once the target exists. */
export default function useScrollToHash(ready: boolean): void {
  const { hash } = useLocation();
  const followedLink = useContext(FollowedLinkContext);
  useEffect(() => {
    if (!ready || !hash || !followedLink) return;
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    (target ?? document.documentElement).scrollIntoView();
  }, [ready, hash, followedLink]);
}
