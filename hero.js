// Barshoum - premium hero banner
const SLOG=['برشوم .. أصالة الماضي وطموح المستقبل','خدماتنا كتير، ومستقبلنا أجمل','مركز ومدينة برشوم .. بيت كل أهلها','إيدنا في إيدين، نبني برشوم'];
const HERO2=()=>`<div class="hero2"><svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" class="h2bg"><defs>
<linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040E14"/><stop offset=".55" stop-color="#0B3A2C"/><stop offset="1" stop-color="#C98A22"/></linearGradient>
<radialGradient id="g2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".35" stop-color="#F4B95C" stop-opacity=".8"/><stop offset="1" stop-color="#F4B95C" stop-opacity="0"/></radialGradient>
<linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0F5A44"/><stop offset="1" stop-color="#062A21"/></linearGradient></defs>
<rect width="360" height="220" fill="url(#g1)"/>
<g class="tw" fill="#FFF3C8"><circle cx="40" cy="30" r="1.3"/><circle cx="90" cy="18" r="1"/><circle cx="150" cy="40" r="1.2"/><circle cx="215" cy="16" r="1"/><circle cx="262" cy="36" r="1.4"/><circle cx="318" cy="22" r="1.1"/><circle cx="120" cy="64" r=".9"/><circle cx="300" cy="66" r="1"/></g>
<circle cx="110" cy="150" r="82" fill="url(#g2)" class="glow"/>
<circle cx="110" cy="150" r="34" fill="#FFE29A"/>
<path d="M0 168 Q60 150 120 164 T240 160 T360 166 V220 H0z" fill="#0A4436" opacity=".9"/>
<g fill="url(#g3)"><path d="M0 182h360v38H0z"/>
<rect x="28" y="150" width="9" height="34"/><path d="M32.5 134 36 150h-7z"/><circle cx="32.5" cy="132" r="3" fill="#F4B95C"/>
<rect x="24" y="162" width="17" height="22"/><path d="M20 162h25l-3-8H23z"/>
<path d="M60 184v-26h26v26M56 158h34l-17-14z"/><path d="M96 184v-20h22v20M92 164h30l-15-11z"/>
<path d="M150 184v-18h24v18M146 166h32l-16-12z"/><path d="M262 184v-24h28v24M258 160h36l-18-14z"/><path d="M300 184v-18h22v18M296 166h30l-15-11z"/>
<path d="M228 184c0-18 2-30 3-44 4 6 14 10 22 8-7 2-14 8-17 18 0 6 0 12 0 18z" opacity=".95"/></g>
<g stroke="#0A4436" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M340 184c0-14-2-26-2-40"/></g>
<g fill="#0A4436"><path d="M338 144c-10-2-22 2-28 10 8-4 18-5 28-4zM338 144c10-4 22-2 30 6-8-3-18-4-30-2zM338 144c-6-10-6-18 0-24 2 8 2 16 0 24z"/></g>
<path d="M0 196 Q90 184 180 194 T360 190 V220 H0z" fill="#E2A93F" opacity=".9"/><path d="M0 206 Q90 196 180 204 T360 200 V220 H0z" fill="#8A5A12" opacity=".7"/>
</svg>
<div class="h2l"><img src="league.jpg" alt="" style="display:none"><img src="logo.svg" alt=""></div>
<div class="h2t"><small>مركز ومدينة</small><b>برشوم</b><div class="sl">${SLOG.map((s,i)=>`<span style="animation-delay:${i*4}s">${s}</span>`).join('')}</div></div></div>`;
