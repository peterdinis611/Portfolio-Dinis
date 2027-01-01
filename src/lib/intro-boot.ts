import {
  BIRTHDAY_END_MS,
  BIRTHDAY_START_MS,
  introSessionKey,
  NYE_END_MS,
  NYE_START_MS,
} from '@/lib/celebration'

/**
 * Runs before paint: hide the splash for returning / reduced-motion visits,
 * and stamp the seasonal variant so the first HTML splash is not a blank navy pane.
 */
export function introBootScript(): string {
  return `(function(){try{var r=document.documentElement;var q=new URLSearchParams(location.search).get('celebrate');var c='none';if(q==='nye'||q==='birthday'||q==='none')c=q;else if(q!=='off'){var t=Date.now();if(t>=${NYE_START_MS}&&t<${NYE_END_MS})c='nye';else if(t>=${BIRTHDAY_START_MS}&&t<${BIRTHDAY_END_MS})c='birthday'}r.dataset.celebration=c;var skip=r.dataset.animations==='off'||window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!skip){try{skip=sessionStorage.getItem(${JSON.stringify(introSessionKey('nye'))})==='1'||sessionStorage.getItem(${JSON.stringify(introSessionKey('birthday'))})==='1'||sessionStorage.getItem(${JSON.stringify(introSessionKey('none'))})==='1'}catch(e){}}if(q==='off')skip=true;if(skip)r.dataset.introSkip='1'}catch(e){}})();`
}
