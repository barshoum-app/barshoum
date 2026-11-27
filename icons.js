// Barshoum - colorful category icons (inline SVG, no emoji fonts needed)
const CI=b=>`<svg viewBox="0 0 48 48" width="34" height="34" style="display:block">${b}</svg>`;
var CIC={
 zap:CI('<path d="M27 3 9 27h12l-3 18 21-26H27z" fill="#F5B50A" stroke="#7A4A00" stroke-width="2.5" stroke-linejoin="round"/>'),
 wrench:CI('<rect x="19" y="5" width="10" height="7" rx="2" fill="#5A6B7B"/><rect x="21" y="11" width="6" height="8" fill="#7C8794"/><path d="M6 21h24a10 10 0 0 1 10 10v3h-8v-3a2 2 0 0 0-2-2H6z" fill="#8F9BA8" stroke="#4A5360" stroke-width="2" stroke-linejoin="round"/><path d="M36 38c-3 4-4 6-4 8a4 4 0 0 0 8 0c0-2-1-4-4-8z" fill="#2F8FE0" transform="translate(0 -3) scale(.9) translate(4 3)"/>'),
 steth:CI('<rect x="8" y="8" width="32" height="32" rx="9" fill="#fff" stroke="#D93434" stroke-width="3"/><path d="M20 15h8v5h5v8h-5v5h-8v-5h-5v-8h5z" fill="#D93434"/>'),
 pill:CI('<g transform="rotate(-40 24 24)"><rect x="4" y="15" width="40" height="18" rx="9" fill="#fff" stroke="#1F7A4D" stroke-width="3"/><path d="M24 15h11a9 9 0 0 1 0 18H24z" fill="#1FA866"/></g><path d="M40 6v8M36 10h8" stroke="#1FA866" stroke-width="3" stroke-linecap="round"/>'),
 saw:CI('<rect x="21" y="18" width="6" height="26" rx="3" fill="#9A5B22" transform="rotate(35 24 31)"/><path d="M7 14c0-4 4-7 10-7h12c3 0 4 3 2 5l-4 3-6-1-6 4-6-1c-2-1-2-2-2-3z" fill="#7C8794" stroke="#4A5360" stroke-width="2" stroke-linejoin="round"/>'),
 bag:CI('<path d="M9 16h30l-2 26H11z" fill="#F08A24" stroke="#9A4B00" stroke-width="2.5" stroke-linejoin="round"/><path d="M17 20v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#9A4B00" stroke-width="3" stroke-linecap="round"/>'),
 truck:CI('<rect x="6" y="8" width="36" height="28" rx="6" fill="#F5B50A" stroke="#7A4A00" stroke-width="2.5"/><rect x="10" y="13" width="28" height="11" rx="2" fill="#CFE9FF"/><circle cx="14" cy="38" r="4.5" fill="#333"/><circle cx="34" cy="38" r="4.5" fill="#333"/><rect x="19" y="29" width="10" height="3" rx="1.5" fill="#7A4A00"/>'),
 siren:CI('<rect x="4" y="16" width="40" height="22" rx="5" fill="#fff" stroke="#C62828" stroke-width="2.8"/><path d="M20 21h4v4h4v4h-4v4h-4v-4h-4v-4h4z" fill="#C62828"/><rect x="31" y="21" width="9" height="9" rx="2" fill="#CFE9FF"/><rect x="18" y="8" width="12" height="7" rx="3" fill="#E53935"/><circle cx="12" cy="40" r="4" fill="#333"/><circle cx="36" cy="40" r="4" fill="#333"/>'),
 food:CI('<path d="M6 26h36a18 14 0 0 0-36 0z" fill="#E8A33A" stroke="#8A5A00" stroke-width="2.5" stroke-linejoin="round"/><rect x="6" y="29" width="36" height="5" rx="2.5" fill="#6BBF59"/><rect x="8" y="36" width="32" height="6" rx="3" fill="#C9762B"/>'),
 teacher:CI('<rect x="4" y="6" width="40" height="26" rx="3" fill="#1F6B4E" stroke="#8A5A12" stroke-width="3"/><path d="M10 14h14M10 20h22M10 26h10" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><circle cx="37" cy="15" r="3.5" fill="#F5B50A"/><path d="M31 30c0-5 12-5 12 0v2H31z" fill="#F5B50A"/><rect x="8" y="35" width="32" height="4" rx="2" fill="#8A5A12"/>'),
 school:CI('<path d="M24 4v8" stroke="#7A4A00" stroke-width="2.5"/><path d="M24 4l9 3-9 3z" fill="#D93434"/><path d="M6 20 24 11l18 9v22H6z" fill="#F2C46B" stroke="#7A4A00" stroke-width="2.5" stroke-linejoin="round"/><rect x="19" y="29" width="10" height="13" rx="1" fill="#7A4A00"/><rect x="10" y="25" width="6" height="6" fill="#CFE9FF"/><rect x="32" y="25" width="6" height="6" fill="#CFE9FF"/>'),
 star:CI('<polygon points="24 4 30 17 44 18 33 28 37 42 24 34 11 42 15 28 4 18 18 17" fill="#F5B50A" stroke="#7A4A00" stroke-width="2.5" stroke-linejoin="round"/>'),
 build:CI('<path d="M6 42h36M10 42V20l14-10 14 10v22" fill="#D8B27A" stroke="#7A4A00" stroke-width="2.5" stroke-linejoin="round"/><rect x="20" y="28" width="8" height="14" fill="#7A4A00"/>')
};
cico=c=>CIC[c.i]||(c.i&&c.i.length<4?`<span style="font-size:28px;line-height:1">${c.i}</span>`:CIC.star);
ICON_CHOICES.push(['teacher','معلمين'],['school','مدارس']);
function ensureCats(){if(D.mig8)return;[['معلمين','teacher'],['مدارس','school']].forEach(x=>{if(!D.cats.some(c=>c.name==x[0]))D.cats.push({id:nid(D.cats),name:x[0],i:x[1]})});D.mig8=1;localStorage.setItem('barshoum2',JSON.stringify(D))}
ensureCats();
