import React, {useEffect} from 'react';
import {useLocation} from 'react-router-dom';

export default function ScrollToTop() {
  const {pathname, hash} = useLocation();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({behavior: 'smooth'});
        if (!reduceMotion) {
          document.querySelector('main')?.animate(
            [{opacity: .55}, {opacity: 1}],
            {duration: 800, easing: 'ease-out'}
          );
        }
      }
      return;
    }

    window.scrollTo({top: 0, behavior: 'smooth'});
  }, [pathname, hash]);

  return null;
}
