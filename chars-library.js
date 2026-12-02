/** 建設職人・人生ゲーム キャラクターSVGライブラリ（全14体）
 *  viewBox: 0 0 200 280
 *  layers: #hair-back / #body / #head / #face / #hair-front
 */
window.CHAR_LIBRARY = {
  worker_hero: {
    label: "若手建設職人（主人公）",
    roleHints: ["apprentice", "craftsman", "player"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back"></g>
  <g id="body">
    <path d="M 62 216 L 54 258 L 90 258 L 95 228 L 105 228 L 110 258 L 146 258 L 138 216 Z" fill="#1E3A8A" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <rect x="52" y="254" width="40" height="14" rx="7" fill="#F59E0B" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="108" y="254" width="40" height="14" rx="7" fill="#F59E0B" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 56 218 L 62 172 C 64 160, 80 156, 100 156 C 120 156, 136 160, 138 172 L 144 218 Z" fill="#1D4ED8" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 60 174 C 42 182, 40 204, 52 212" fill="none" stroke="#1D4ED8" stroke-width="14" stroke-linecap="round"/>
    <path d="M 60 174 C 42 182, 40 204, 52 212" fill="none" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
    <circle cx="52" cy="212" r="7.5" fill="#FACC15" stroke="#1E293B" stroke-width="3"/>
    <path d="M 140 174 C 158 182, 160 204, 148 212" fill="none" stroke="#1D4ED8" stroke-width="14" stroke-linecap="round"/>
    <path d="M 140 174 C 158 182, 160 204, 148 212" fill="none" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
    <circle cx="148" cy="212" r="7.5" fill="#FACC15" stroke="#1E293B" stroke-width="3"/>
    <rect x="58" y="208" width="84" height="11" rx="4" fill="#1E293B"/>
    <rect x="91" y="206" width="18" height="15" rx="3" fill="#CBD5E1" stroke="#1E293B" stroke-width="2.5"/>
    <rect x="64" y="210" width="18" height="22" rx="4" fill="#D97706" stroke="#1E293B" stroke-width="3"/>
    <path d="M 74 156 Q 100 176 126 156 L 120 186 L 106 182 L 103 168 L 97 168 L 94 182 L 80 186 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
  </g>
  <g id="head">
    <circle cx="50" cy="110" r="9" fill="#F6C5A8" stroke="#1E293B" stroke-width="4"/>
    <circle cx="150" cy="110" r="9" fill="#F6C5A8" stroke="#1E293B" stroke-width="4"/>
    <rect x="52" y="60" width="96" height="92" rx="44" fill="#FFD5BC" stroke="#1E293B" stroke-width="4.5"/>
  </g>
  <g id="face">
    <circle cx="77" cy="108" r="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
    <circle cx="79" cy="108" r="6" fill="#1E293B"/>
    <circle cx="81" cy="105" r="2.2" fill="#FFFFFF"/>
    <circle cx="123" cy="108" r="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
    <circle cx="121" cy="108" r="6" fill="#1E293B"/>
    <circle cx="123" cy="105" r="2.2" fill="#FFFFFF"/>
    <path d="M 65 91 Q 77 85 89 91" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 111 91 Q 123 85 135 91" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="65" cy="122" rx="5.5" ry="3" fill="#FB7185" opacity="0.5"/>
    <ellipse cx="135" cy="122" rx="5.5" ry="3" fill="#FB7185" opacity="0.5"/>
    <path d="M 85 129 Q 100 147 115 129 Z" fill="#F43F5E" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 89 130 L 111 130 L 108 135 L 92 135 Z" fill="#FFFFFF"/>
  </g>
  <g id="hair-front">
    <path d="M 64 80 Q 76 92 88 78 Q 100 92 112 78 Q 124 92 136 80" fill="none" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
    <path d="M 48 78 C 48 30, 152 30, 152 78 Z" fill="#FACC15" stroke="#1E293B" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 93 35 L 107 35 L 105 76 L 95 76 Z" fill="#FEF08A" stroke="#1E293B" stroke-width="2.5"/>
    <path d="M 97 51 H 103 V 59 H 97 Z M 94 54 H 106 V 56 H 94 Z" fill="#16A34A"/>
    <path d="M 40 78 Q 100 70 160 78 Q 160 86 100 80 Q 40 86 40 78 Z" fill="#EAB308" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
  </g>
</svg>`
  },

  worker_veteran: {
    label: "ベテラン親方",
    roleHints: ["foreman", "solo", "ceo", "mentor"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back"></g>
  <g id="body">
    <path d="M 60 216 L 54 258 L 90 258 L 95 228 L 105 228 L 110 258 L 146 258 L 140 216 Z" fill="#1E293B" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>
    <rect x="52" y="254" width="40" height="14" rx="7" fill="#475569" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="108" y="254" width="40" height="14" rx="7" fill="#475569" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 52 218 L 58 170 C 60 158, 78 154, 100 154 C 122 154, 140 158, 142 170 L 148 218 Z" fill="#1E3A8A" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 62 156 L 138 156 L 144 218 L 56 218 Z" fill="#64748B" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="71" cy="198" r="9" fill="#1E293B" stroke="#CBD5E1" stroke-width="2.5"/>
    <circle cx="129" cy="198" r="9" fill="#1E293B" stroke="#CBD5E1" stroke-width="2.5"/>
    <path d="M 78 156 L 78 218 M 122 156 L 122 218" stroke="#A3E635" stroke-width="4.5"/>
  </g>
  <g id="head">
    <circle cx="50" cy="110" r="9" fill="#E5B092" stroke="#1E293B" stroke-width="4"/>
    <circle cx="150" cy="110" r="9" fill="#E5B092" stroke="#1E293B" stroke-width="4"/>
    <rect x="52" y="60" width="96" height="92" rx="42" fill="#F3C3A6" stroke="#1E293B" stroke-width="4.5"/>
  </g>
  <g id="face">
    <circle cx="77" cy="108" r="10" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
    <circle cx="79" cy="108" r="5" fill="#1E293B"/>
    <circle cx="123" cy="108" r="10" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
    <circle cx="121" cy="108" r="5" fill="#1E293B"/>
    <path d="M 64 91 L 89 95" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 136 91 L 111 95" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 74 126 Q 100 116 126 126 Q 112 132 100 128 Q 88 132 74 126 Z" fill="#334155" stroke="#1E293B" stroke-width="2.5"/>
    <path d="M 86 134 Q 100 144 114 134 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
  </g>
  <g id="hair-front">
    <path d="M 48 78 C 48 30, 152 30, 152 78 Z" fill="#F8FAFC" stroke="#1E293B" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 97 35 H 103 V 43 H 97 Z M 94 38 H 106 V 40 H 94 Z" fill="#16A34A"/>
    <path d="M 40 78 Q 100 70 160 78 Q 160 86 100 80 Q 40 86 40 78 Z" fill="#E2E8F0" stroke="#1E293B" stroke-width="4"/>
    <rect x="62" y="52" width="34" height="18" rx="7" fill="#38BDF8" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="104" y="52" width="34" height="18" rx="7" fill="#38BDF8" stroke="#1E293B" stroke-width="3.5"/>
    <line x1="96" y1="61" x2="104" y2="61" stroke="#1E293B" stroke-width="4"/>
  </g>
</svg>`
  },

  worker_girl: {
    label: "現場女子",
    roleHints: ["apprentice", "craftsman", "player_female", "colleague"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back">
    <path d="M 142 72 C 174 62, 184 100, 166 126 C 160 110, 150 98, 140 92 Z" fill="#92400E" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
  </g>
  <g id="body">
    <path d="M 64 216 L 60 258 L 92 258 L 96 228 L 104 228 L 108 258 L 140 258 L 136 216 Z" fill="#334155" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <rect x="58" y="254" width="36" height="14" rx="7" fill="#F472B6" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="106" y="254" width="36" height="14" rx="7" fill="#F472B6" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 58 216 L 64 172 C 66 160, 80 156, 100 156 C 120 156, 134 160, 136 172 L 142 216 Z" fill="#38BDF8" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <rect x="60" y="208" width="80" height="10" rx="4" fill="#1E293B"/>
    <rect x="112" y="210" width="20" height="20" rx="4" fill="#F59E0B" stroke="#1E293B" stroke-width="3"/>
  </g>
  <g id="head">
    <rect x="54" y="64" width="92" height="88" rx="42" fill="#FFE0D0" stroke="#1E293B" stroke-width="4.5"/>
  </g>
  <g id="face">
    <circle cx="78" cy="110" r="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
    <circle cx="80" cy="110" r="6" fill="#E11D48"/>
    <circle cx="82" cy="107" r="2.2" fill="#FFFFFF"/>
    <circle cx="122" cy="110" r="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
    <circle cx="120" cy="110" r="6" fill="#E11D48"/>
    <circle cx="122" cy="107" r="2.2" fill="#FFFFFF"/>
    <ellipse cx="66" cy="123" rx="5.5" ry="3" fill="#F43F5E" opacity="0.55"/>
    <ellipse cx="134" cy="123" rx="5.5" ry="3" fill="#F43F5E" opacity="0.55"/>
    <path d="M 88 128 Q 100 144 112 128 Z" fill="#FB7185" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
  </g>
  <g id="hair-front">
    <path d="M 54 102 C 52 72, 148 72, 146 102 Q 134 86 122 96 Q 110 82 100 96 Q 90 82 78 96 Q 66 86 54 102 Z" fill="#92400E" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 50 78 C 50 32, 150 32, 150 78 Z" fill="#F9A8D4" stroke="#1E293B" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 44 78 Q 100 70 156 78 Q 156 86 100 80 Q 44 86 44 78 Z" fill="#F472B6" stroke="#1E293B" stroke-width="4"/>
  </g>
</svg>`
  },

  worker_director: {
    label: "現場監督女子",
    roleHints: ["cm", "player_female", "career_heroine"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back">
    <path d="M 56 106 C 50 132, 62 150, 72 152 L 128 152 C 138 150, 150 132, 144 106 Z" fill="#1E293B" stroke="#0F172A" stroke-width="3.5"/>
  </g>
  <g id="body">
    <path d="M 64 216 L 60 258 L 92 258 L 96 228 L 104 228 L 108 258 L 140 258 L 136 216 Z" fill="#334155" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <rect x="58" y="254" width="36" height="14" rx="7" fill="#0D9488" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="106" y="254" width="36" height="14" rx="7" fill="#0D9488" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 58 216 L 64 172 C 66 160, 80 156, 100 156 C 120 156, 134 160, 136 172 L 142 216 Z" fill="#1E3A8A" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <rect x="68" y="176" width="44" height="34" rx="4" fill="#D97706" stroke="#1E293B" stroke-width="3"/>
    <rect x="73" y="180" width="34" height="25" rx="2" fill="#FFFFFF"/>
    <line x1="78" y1="187" x2="102" y2="187" stroke="#0284C7" stroke-width="2.5"/>
    <line x1="78" y1="194" x2="96" y2="194" stroke="#94A3B8" stroke-width="2.5"/>
    <g transform="rotate(-16 144 196)">
      <rect x="134" y="166" width="16" height="52" rx="4" fill="#F8FAFC" stroke="#1E293B" stroke-width="3"/>
      <ellipse cx="142" cy="166" rx="8" ry="3.5" fill="#38BDF8" stroke="#1E293B" stroke-width="2"/>
    </g>
  </g>
  <g id="head">
    <rect x="54" y="64" width="92" height="88" rx="42" fill="#FFE4D6" stroke="#1E293B" stroke-width="4.5"/>
  </g>
  <g id="face">
    <circle cx="78" cy="110" r="9.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="79" cy="110" r="5" fill="#0F766E"/>
    <circle cx="122" cy="110" r="9.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="121" cy="110" r="5" fill="#0F766E"/>
    <circle cx="78" cy="110" r="13.5" fill="none" stroke="#1E293B" stroke-width="2.8"/>
    <circle cx="122" cy="110" r="13.5" fill="none" stroke="#1E293B" stroke-width="2.8"/>
    <line x1="91.5" y1="110" x2="108.5" y2="110" stroke="#1E293B" stroke-width="2.8"/>
    <path d="M 91 130 Q 100 137 109 130" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g id="hair-front">
    <path d="M 52 108 C 50 68, 150 68, 148 108 L 138 92 Q 112 84 100 76 Q 88 84 62 92 Z" fill="#1E293B" stroke="#0F172A" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 50 78 C 50 32, 150 32, 150 78 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 44 78 Q 100 70 156 78 Q 156 86 100 80 Q 44 86 44 78 Z" fill="#CCFBF1" stroke="#1E293B" stroke-width="4"/>
  </g>
</svg>`
  },

  heroine_cute: {
    label: "王道かわいい系彼女",
    roleHints: ["partner"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back">
    <path d="M 62 84 C 48 96, 46 124, 54 144 C 60 158, 72 162, 78 152 C 74 144, 70 132, 70 116 L 130 116 C 130 132, 126 144, 122 152 C 128 162, 140 158, 146 144 C 154 124, 152 96, 138 84 C 126 52, 74 52, 62 84 Z" fill="#7C3F2C" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
  </g>
  <g id="body">
    <rect x="78" y="214" width="11" height="46" rx="5" fill="#FFE4D6" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="111" y="214" width="11" height="46" rx="5" fill="#FFE4D6" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 70 256 Q 82 252 91 258 L 91 267 L 70 267 Z" fill="#F43F5E" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 109 258 Q 118 252 130 256 L 130 267 L 109 267 Z" fill="#F43F5E" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="93" y="130" width="14" height="20" rx="6" fill="#FFE4D6" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 80 180 L 120 180 L 140 220 Q 100 228 60 220 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 74 150 C 84 146, 116 146, 126 150 L 120 182 L 80 182 Z" fill="#F9A8D4" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <line x1="100" y1="148" x2="100" y2="182" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="100" cy="158" r="2" fill="#FFFFFF"/>
    <circle cx="100" cy="168" r="2" fill="#FFFFFF"/>
    <path d="M 74 154 L 60 190" stroke="#F9A8D4" stroke-width="10" stroke-linecap="round"/>
    <path d="M 74 154 L 60 190" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 126 154 L 140 190" stroke="#F9A8D4" stroke-width="10" stroke-linecap="round"/>
    <path d="M 126 154 L 140 190" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
  </g>
  <g id="head">
    <path d="M 64 80 C 64 52, 136 52, 136 80 L 134 106 C 134 125, 116 136, 100 136 C 84 136, 66 125, 66 106 Z" fill="#FFE8DC" stroke="#1E293B" stroke-width="4"/>
  </g>
  <g id="face">
    <ellipse cx="82" cy="99" rx="9" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="83" cy="99" r="5" fill="#DB2777"/>
    <circle cx="81" cy="97" r="1.8" fill="#FFFFFF"/>
    <path d="M 71 96 Q 82 90 92 97" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
    <ellipse cx="118" cy="99" rx="9" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="117" cy="99" r="5" fill="#DB2777"/>
    <circle cx="115" cy="97" r="1.8" fill="#FFFFFF"/>
    <path d="M 108 97 Q 118 90 129 96" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
    <ellipse cx="71" cy="110" rx="5" ry="2.8" fill="#FB7185" opacity="0.45"/>
    <ellipse cx="129" cy="110" rx="5" ry="2.8" fill="#FB7185" opacity="0.45"/>
    <path d="M 92 120 Q 100 128 108 120 Q 100 123 92 120 Z" fill="#F43F5E" stroke="#E11D48" stroke-width="2" stroke-linejoin="round"/>
  </g>
  <g id="hair-front">
    <path d="M 62 98 C 60 52, 140 52, 138 98 C 136 114, 132 124, 128 130 C 130 112, 130 96, 126 84 C 122 92, 118 96, 116 82 C 110 94, 106 96, 102 80 C 96 94, 92 96, 86 82 C 82 94, 78 96, 74 84 C 70 96, 70 112, 72 130 C 68 124, 64 114, 62 98 Z" fill="#7C3F2C" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="124,72 114,66 115,78" fill="#F43F5E" stroke="#1E293B" stroke-width="2"/>
    <polygon points="124,72 134,66 133,78" fill="#F43F5E" stroke="#1E293B" stroke-width="2"/>
    <circle cx="124" cy="72" r="2.5" fill="#FEF08A"/>
  </g>
</svg>`
  },

  heroine_gyaru: {
    label: "華やかギャル系彼女",
    roleHints: ["partner"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back">
    <path d="M 64 70 C 32 60, 22 108, 38 138 C 30 150, 40 162, 50 152 C 48 134, 56 112, 64 98 Z" fill="#FACC15" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 136 70 C 168 60, 178 108, 162 138 C 170 150, 160 162, 150 152 C 152 134, 144 112, 136 98 Z" fill="#FACC15" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
  </g>
  <g id="body">
    <rect x="78" y="210" width="11" height="48" rx="5" fill="#F8CAAE" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="111" y="210" width="11" height="48" rx="5" fill="#F8CAAE" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="70" y="252" width="22" height="15" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="108" y="252" width="22" height="15" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="93" y="130" width="14" height="20" rx="6" fill="#F8CAAE" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 78 184 L 122 184 L 130 212 L 70 212 Z" fill="#3B82F6" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 66 156 Q 100 166 134 156 L 124 186 L 76 186 Z" fill="#EC4899" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 68 160 L 54 194" stroke="#F8CAAE" stroke-width="9" stroke-linecap="round"/>
    <path d="M 68 160 L 54 194" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="52" cy="197" r="3" fill="#F43F5E"/>
    <path d="M 132 160 L 146 194" stroke="#F8CAAE" stroke-width="9" stroke-linecap="round"/>
    <path d="M 132 160 L 146 194" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="138" y="192" width="22" height="18" rx="4" fill="#FACC15" stroke="#1E293B" stroke-width="3"/>
  </g>
  <g id="head">
    <path d="M 64 80 C 64 52, 136 52, 136 80 L 134 106 C 134 125, 116 136, 100 136 C 84 136, 66 125, 66 106 Z" fill="#FFD8C2" stroke="#1E293B" stroke-width="4"/>
  </g>
  <g id="face">
    <ellipse cx="82" cy="99" rx="9" ry="7.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="83" cy="99" r="5" fill="#0284C7"/>
    <circle cx="81" cy="97" r="1.8" fill="#FFFFFF"/>
    <path d="M 69 94 L 74 97 M 71 89 L 77 94" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M 109 99 Q 118 91 127 99" fill="none" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round"/>
    <ellipse cx="71" cy="110" rx="5.5" ry="3" fill="#F43F5E" opacity="0.55"/>
    <ellipse cx="129" cy="110" rx="5.5" ry="3" fill="#F43F5E" opacity="0.55"/>
    <path d="M 90 118 Q 100 131 110 118 Z" fill="#F43F5E" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/>
  </g>
  <g id="hair-front">
    <path d="M 62 96 C 60 50, 140 50, 138 96 Q 126 84 116 74 Q 106 88 98 72 Q 88 88 78 76 Z" fill="#FDE047" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="70" cy="66" r="9" fill="#F43F5E" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="70" cy="66" r="3" fill="#FEF08A"/>
  </g>
</svg>`
  },

  heroine_cool: {
    label: "クールビューティー系彼女",
    roleHints: ["partner"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back">
    <path d="M 62 84 C 54 114, 54 156, 62 194 C 66 206, 74 210, 78 206 L 122 206 C 126 210, 134 206, 138 194 C 146 156, 146 114, 138 84 C 126 50, 74 50, 62 84 Z" fill="#1E1B4B" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>
  </g>
  <g id="body">
    <rect x="80" y="216" width="10" height="44" rx="5" fill="#FFE8DC" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="110" y="216" width="10" height="44" rx="5" fill="#FFE8DC" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 72 256 Q 84 252 91 258 L 91 267 L 72 267 Z" fill="#1E293B" stroke="#0F172A" stroke-width="3.5"/>
    <path d="M 109 258 Q 116 252 128 256 L 128 267 L 109 267 Z" fill="#1E293B" stroke="#0F172A" stroke-width="3.5"/>
    <rect x="93" y="130" width="14" height="20" rx="6" fill="#FFE8DC" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 78 182 L 122 182 L 125 220 L 75 220 Z" fill="#1E293B" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 74 150 C 84 146, 116 146, 126 150 L 122 184 L 78 184 Z" fill="#881337" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 88 148 L 100 166 L 112 148" fill="#FFE8DC" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M 74 154 L 62 192" stroke="#881337" stroke-width="9" stroke-linecap="round"/>
    <path d="M 74 154 L 62 192" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 126 154 L 138 192" stroke="#881337" stroke-width="9" stroke-linecap="round"/>
    <path d="M 126 154 L 138 192" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
  </g>
  <g id="head">
    <path d="M 64 80 C 64 52, 136 52, 136 80 L 134 106 C 134 125, 116 136, 100 136 C 84 136, 66 125, 66 106 Z" fill="#FFE8DC" stroke="#1E293B" stroke-width="4"/>
    <circle cx="63" cy="112" r="3.5" fill="#E2E8F0" stroke="#1E293B" stroke-width="2"/>
    <circle cx="137" cy="112" r="3.5" fill="#E2E8F0" stroke="#1E293B" stroke-width="2"/>
  </g>
  <g id="face">
    <path d="M 71 99 Q 82 92 92 99 Q 82 105 71 99 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="82" cy="99" r="4.2" fill="#4338CA"/>
    <circle cx="80" cy="97" r="1.5" fill="#FFFFFF"/>
    <path d="M 108 99 Q 118 92 129 99 Q 118 105 108 99 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="118" cy="99" r="4.2" fill="#4338CA"/>
    <circle cx="116" cy="97" r="1.5" fill="#FFFFFF"/>
    <path d="M 71 88 L 91 90" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
    <path d="M 129 88 L 109 90" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
    <path d="M 92 120 Q 100 126 108 120" fill="none" stroke="#9F1239" stroke-width="2.8" stroke-linecap="round"/>
  </g>
  <g id="hair-front">
    <path d="M 62 104 C 60 50, 140 50, 138 104 C 136 122, 132 138, 128 152 C 130 124, 130 98, 124 84 C 106 82, 94 74, 86 66 C 80 78, 72 86, 68 92 C 66 108, 66 128, 68 152 C 64 138, 62 120, 62 104 Z" fill="#1E1B4B" stroke="#0F172A" stroke-width="3.5" stroke-linejoin="round"/>
  </g>
</svg>`
  },

  heroine_sporty: {
    label: "元気スポーティー系彼女",
    roleHints: ["partner"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back">
    <path d="M 60 84 C 54 98, 56 114, 48 122 C 56 126, 66 124, 72 116 L 128 116 C 134 124, 144 126, 152 122 C 144 114, 146 98, 140 84 C 128 50, 72 50, 60 84 Z" fill="#C2410C" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
  </g>
  <g id="body">
    <rect x="78" y="210" width="11" height="48" rx="5" fill="#FFD8C2" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="111" y="210" width="11" height="48" rx="5" fill="#FFD8C2" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="70" y="252" width="24" height="15" rx="7.5" fill="#10B981" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="106" y="252" width="24" height="15" rx="7.5" fill="#10B981" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="93" y="130" width="14" height="20" rx="6" fill="#FFD8C2" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 78 184 L 122 184 L 126 212 L 102 212 L 100 202 L 98 212 L 74 212 Z" fill="#334155" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 72 186 L 76 150 C 78 146, 122 146, 124 150 L 128 186 Z" fill="#34D399" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <line x1="100" y1="148" x2="100" y2="186" stroke="#1E293B" stroke-width="2.5"/>
    <path d="M 74 154 L 58 190" stroke="#FFD8C2" stroke-width="9" stroke-linecap="round"/>
    <path d="M 74 154 L 58 190" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 126 154 L 142 190" stroke="#FFD8C2" stroke-width="9" stroke-linecap="round"/>
    <path d="M 126 154 L 142 190" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
  </g>
  <g id="head">
    <path d="M 64 80 C 64 52, 136 52, 136 80 L 134 106 C 134 125, 116 136, 100 136 C 84 136, 66 125, 66 106 Z" fill="#FFE0D0" stroke="#1E293B" stroke-width="4"/>
    <circle cx="137" cy="112" r="5" fill="none" stroke="#FACC15" stroke-width="2.8"/>
  </g>
  <g id="face">
    <ellipse cx="82" cy="99" rx="9" ry="7.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="83" cy="99" r="5" fill="#EA580C"/>
    <circle cx="81" cy="97" r="1.8" fill="#FFFFFF"/>
    <ellipse cx="118" cy="99" rx="9" ry="7.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="117" cy="99" r="5" fill="#EA580C"/>
    <circle cx="115" cy="97" r="1.8" fill="#FFFFFF"/>
    <ellipse cx="71" cy="110" rx="5" ry="2.8" fill="#FB923C" opacity="0.5"/>
    <ellipse cx="129" cy="110" rx="5" ry="2.8" fill="#FB923C" opacity="0.5"/>
    <path d="M 89 118 Q 100 132 111 118 Z" fill="#F43F5E" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/>
  </g>
  <g id="hair-front">
    <path d="M 60 98 C 58 50, 142 50, 138 94 C 134 86, 128 80, 122 76 C 110 86, 98 84, 88 74 C 82 86, 74 88, 68 82 C 66 96, 66 110, 62 118 C 56 112, 58 104, 60 98 Z" fill="#EA580C" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
  </g>
</svg>`
  },

  heroine_ol: {
    label: "知的で優しい丸の内OL",
    roleHints: ["partner"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back">
    <path d="M 62 84 C 54 104, 56 132, 64 148 L 136 148 C 144 132, 146 104, 138 84 C 126 52, 74 52, 62 84 Z" fill="#451A03" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
  </g>
  <g id="body">
    <rect x="80" y="216" width="10" height="44" rx="5" fill="#FFE4D6" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="110" y="216" width="10" height="44" rx="5" fill="#FFE4D6" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 72 256 Q 84 252 91 258 L 91 267 L 72 267 Z" fill="#1E3A8A" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 109 258 Q 116 252 128 256 L 128 267 L 109 267 Z" fill="#1E3A8A" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="93" y="130" width="14" height="20" rx="6" fill="#FFE4D6" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 78 182 L 122 182 L 125 220 L 75 220 Z" fill="#1E3A8A" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 74 150 C 84 146, 116 146, 126 150 L 122 184 L 78 184 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="100,154 91,149 93,160" fill="#38BDF8" stroke="#1E293B" stroke-width="2"/>
    <polygon points="100,154 109,149 107,160" fill="#38BDF8" stroke="#1E293B" stroke-width="2"/>
    <rect x="93" y="168" width="14" height="10" rx="2" fill="#E0F2FE" stroke="#1E293B" stroke-width="2"/>
    <rect x="122" y="166" width="32" height="26" rx="3" fill="#94A3B8" stroke="#1E293B" stroke-width="3"/>
    <rect x="126" y="170" width="24" height="18" rx="1" fill="#FFFFFF"/>
  </g>
  <g id="head">
    <path d="M 64 80 C 64 52, 136 52, 136 80 L 134 106 C 134 125, 116 136, 100 136 C 84 136, 66 125, 66 106 Z" fill="#FFE8DC" stroke="#1E293B" stroke-width="4"/>
  </g>
  <g id="face">
    <ellipse cx="82" cy="99" rx="9" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="83" cy="99" r="4.8" fill="#0369A1"/>
    <circle cx="81" cy="97" r="1.8" fill="#FFFFFF"/>
    <ellipse cx="118" cy="99" rx="9" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="117" cy="99" r="4.8" fill="#0369A1"/>
    <circle cx="115" cy="97" r="1.8" fill="#FFFFFF"/>
    <path d="M 92 119 Q 100 126 108 119" fill="none" stroke="#E11D48" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g id="hair-front">
    <path d="M 62 98 C 60 52, 140 52, 138 98 L 130 82 Q 106 76 92 68 Q 78 82 68 90 Z" fill="#451A03" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
  </g>
</svg>`
  },

  heroine_celebrity: {
    label: "華やかなセレブお嬢様",
    roleHints: ["partner"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back">
    <path d="M 62 82 C 42 86, 42 108, 60 110 C 40 114, 40 138, 60 140 C 44 146, 48 166, 64 164 L 68 106 Z" fill="#FACC15" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 138 82 C 158 86, 158 108, 140 110 C 160 114, 160 138, 140 140 C 156 146, 152 166, 136 164 L 132 106 Z" fill="#FACC15" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
  </g>
  <g id="body">
    <path d="M 72 256 Q 84 252 91 258 L 91 267 L 72 267 Z" fill="#FACC15" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 109 258 Q 116 252 128 256 L 128 267 L 109 267 Z" fill="#FACC15" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="93" y="130" width="14" height="20" rx="6" fill="#FFE8DC" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 86 148 Q 100 158 114 148" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-dasharray="1 4" stroke-linecap="round"/>
    <path d="M 76 150 C 86 146, 114 146, 124 150 L 116 182 L 148 256 Q 100 266 52 256 L 84 182 Z" fill="#7E22CE" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 84 182 L 116 182 L 132 256 L 68 256 Z" fill="#A855F7" opacity="0.45"/>
    <path d="M 126 182 L 158 164 A 25 25 0 0 1 160 198 Z" fill="#FEF08A" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
  </g>
  <g id="head">
    <path d="M 64 80 C 64 52, 136 52, 136 80 L 134 106 C 134 125, 116 136, 100 136 C 84 136, 66 125, 66 106 Z" fill="#FFE8DC" stroke="#1E293B" stroke-width="4"/>
  </g>
  <g id="face">
    <ellipse cx="82" cy="99" rx="9" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="83" cy="99" r="4.8" fill="#9333EA"/>
    <circle cx="81" cy="97" r="1.8" fill="#FFFFFF"/>
    <ellipse cx="118" cy="99" rx="9" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="117" cy="99" r="4.8" fill="#9333EA"/>
    <circle cx="115" cy="97" r="1.8" fill="#FFFFFF"/>
    <ellipse cx="100" cy="120" rx="4" ry="5" fill="#FB7185" stroke="#1E293B" stroke-width="2"/>
  </g>
  <g id="hair-front">
    <path d="M 62 94 C 60 50, 140 50, 138 94 L 128 80 Q 100 70 72 80 Z" fill="#FDE047" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="86,58 93,46 100,54 107,46 114,58" fill="#FACC15" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/>
  </g>
</svg>`
  },

  heroine_nursery: {
    label: "笑顔が素敵な保育士さん",
    roleHints: ["partner"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back">
    <path d="M 62 84 C 50 100, 50 128, 58 146 C 64 156, 74 158, 80 152 L 120 152 C 126 158, 136 156, 142 146 C 150 128, 150 100, 138 84 C 126 52, 74 52, 62 84 Z" fill="#78350F" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
  </g>
  <g id="body">
    <rect x="78" y="216" width="11" height="44" rx="5" fill="#FFE4D6" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="111" y="216" width="11" height="44" rx="5" fill="#FFE4D6" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="70" y="254" width="24" height="14" rx="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="106" y="254" width="24" height="14" rx="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="93" y="130" width="14" height="20" rx="6" fill="#FFE4D6" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 70 152 C 80 146, 120 146, 130 152 L 136 218 L 64 218 Z" fill="#FEF9C3" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 78 150 L 122 150 L 130 220 L 70 220 Z" fill="#F472B6" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="83" y="160" width="15" height="8" rx="2" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
    <circle cx="106" cy="198" r="8" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
    <ellipse cx="103" cy="188" rx="2.2" ry="5.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
    <ellipse cx="109" cy="188" rx="2.2" ry="5.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
  </g>
  <g id="head">
    <path d="M 64 80 C 64 52, 136 52, 136 80 L 134 106 C 134 125, 116 136, 100 136 C 84 136, 66 125, 66 106 Z" fill="#FFE8DC" stroke="#1E293B" stroke-width="4"/>
  </g>
  <g id="face">
    <ellipse cx="82" cy="99" rx="9" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="83" cy="99" r="4.8" fill="#92400E"/>
    <circle cx="81" cy="97" r="1.8" fill="#FFFFFF"/>
    <ellipse cx="118" cy="99" rx="9" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="117" cy="99" r="4.8" fill="#92400E"/>
    <circle cx="115" cy="97" r="1.8" fill="#FFFFFF"/>
    <ellipse cx="71" cy="110" rx="5.5" ry="3" fill="#FB7185" opacity="0.5"/>
    <ellipse cx="129" cy="110" rx="5.5" ry="3" fill="#FB7185" opacity="0.5"/>
    <path d="M 90 118 Q 100 130 110 118 Z" fill="#FB7185" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/>
  </g>
  <g id="hair-front">
    <path d="M 62 96 C 60 52, 140 52, 138 96 C 136 112, 132 126, 128 136 C 130 116, 128 96, 122 84 Q 112 92 104 78 Q 96 92 88 78 Q 80 92 76 84 C 72 96, 70 116, 72 136 C 68 126, 64 112, 62 96 Z" fill="#78350F" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="134,88 126,82 127,94" fill="#F472B6" stroke="#1E293B" stroke-width="2"/>
    <polygon points="134,88 142,82 141,94" fill="#F472B6" stroke="#1E293B" stroke-width="2"/>
  </g>
</svg>`
  },

  heroine_nurse: {
    label: "頼れる白衣のナースさん",
    roleHints: ["partner"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back">
    <circle cx="136" cy="84" r="14" fill="#334155" stroke="#1E293B" stroke-width="3.5"/>
  </g>
  <g id="body">
    <rect x="78" y="216" width="11" height="44" rx="5" fill="#FFE4D6" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="111" y="216" width="11" height="44" rx="5" fill="#FFE4D6" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="70" y="254" width="24" height="14" rx="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="106" y="254" width="24" height="14" rx="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="93" y="130" width="14" height="20" rx="6" fill="#FFE4D6" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 72 150 C 82 146, 118 146, 128 150 L 134 220 L 66 220 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 86 148 L 100 166 L 114 148" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
    <path d="M 86 150 C 82 170, 118 170, 114 150" fill="none" stroke="#334155" stroke-width="3"/>
    <line x1="100" y1="165" x2="100" y2="180" stroke="#334155" stroke-width="2.5"/>
    <circle cx="100" cy="183" r="4.5" fill="#94A3B8" stroke="#1E293B" stroke-width="2"/>
    <rect x="122" y="168" width="30" height="38" rx="4" fill="#38BDF8" stroke="#1E293B" stroke-width="3"/>
    <rect x="126" y="172" width="22" height="30" rx="2" fill="#FFFFFF"/>
    <line x1="130" y1="180" x2="144" y2="180" stroke="#94A3B8" stroke-width="2"/>
    <line x1="130" y1="186" x2="140" y2="186" stroke="#94A3B8" stroke-width="2"/>
  </g>
  <g id="head">
    <path d="M 64 80 C 64 52, 136 52, 136 80 L 134 106 C 134 125, 116 136, 100 136 C 84 136, 66 125, 66 106 Z" fill="#FFE8DC" stroke="#1E293B" stroke-width="4"/>
  </g>
  <g id="face">
    <ellipse cx="82" cy="99" rx="9" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="83" cy="99" r="4.8" fill="#0284C7"/>
    <circle cx="81" cy="97" r="1.8" fill="#FFFFFF"/>
    <ellipse cx="118" cy="99" rx="9" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="117" cy="99" r="4.8" fill="#0284C7"/>
    <circle cx="115" cy="97" r="1.8" fill="#FFFFFF"/>
    <path d="M 92 119 Q 100 126 108 119" fill="none" stroke="#F43F5E" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g id="hair-front">
    <path d="M 62 96 C 60 52, 140 52, 138 96 L 130 82 Q 104 76 90 68 Q 76 82 68 90 Z" fill="#334155" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 76 58 L 82 40 L 118 40 L 124 58 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 98 44 H 102 V 54 H 98 Z M 95 47 H 105 V 51 H 95 Z" fill="#F43F5E"/>
  </g>
</svg>`
  },

  architect_boy: {
    label: "一級建築士・ハルト",
    roleHints: ["partner", "male"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back">
    <path d="M 60 88 C 56 108, 60 124, 68 130 L 132 130 C 140 124, 144 108, 140 88 Z" fill="#1E293B" stroke="#0F172A" stroke-width="3.5"/>
  </g>
  <g id="body">
    <path d="M 70 214 L 68 258 L 94 258 L 98 224 L 102 224 L 106 258 L 132 258 L 130 214 Z" fill="#334155" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <rect x="64" y="254" width="32" height="14" rx="6" fill="#451A03" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="104" y="254" width="32" height="14" rx="6" fill="#451A03" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="91" y="132" width="18" height="22" rx="6" fill="#FFE4D6" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 64 152 C 74 146, 126 146, 136 152 L 132 216 L 68 216 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 70 152 L 130 152 L 128 214 L 72 214 Z" fill="#1E3A8A" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="88,150 100,174 112,150" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <polygon points="97,154 103,154 102,172 98,172" fill="#0284C7"/>
    <path d="M 66 156 L 54 196" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round"/>
    <path d="M 66 156 L 54 196" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 134 156 L 146 196" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round"/>
    <path d="M 134 156 L 146 196" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="128" y="176" width="34" height="26" rx="4" fill="#0F172A" stroke="#1E293B" stroke-width="3"/>
    <line x1="128" y1="184" x2="162" y2="184" stroke="#38BDF8" stroke-width="2.5"/>
  </g>
  <g id="head">
    <path d="M 60 80 C 60 50, 140 50, 140 80 L 138 110 C 138 130, 118 142, 100 142 C 82 142, 62 130, 62 110 Z" fill="#FFE4D6" stroke="#1E293B" stroke-width="4"/>
  </g>
  <g id="face">
    <ellipse cx="80" cy="102" rx="9" ry="6.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="81" cy="102" r="4.5" fill="#1E3A8A"/>
    <ellipse cx="120" cy="102" rx="9" ry="6.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="119" cy="102" r="4.5" fill="#1E3A8A"/>
    <rect x="67" y="94" width="26" height="16" rx="4" fill="none" stroke="#334155" stroke-width="2.8"/>
    <rect x="107" y="94" width="26" height="16" rx="4" fill="none" stroke="#334155" stroke-width="2.8"/>
    <line x1="93" y1="101" x2="107" y2="101" stroke="#334155" stroke-width="2.8"/>
    <path d="M 90 123 Q 100 130 110 123" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g id="hair-front">
    <path d="M 58 96 C 56 48, 144 48, 142 96 L 132 82 Q 112 90 100 72 Q 86 90 68 82 Z" fill="#1E293B" stroke="#0F172A" stroke-width="3.5" stroke-linejoin="round"/>
  </g>
</svg>`
  },

  senior_tobi: {
    label: "先輩とび職・レン",
    roleHints: ["partner", "male"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back"></g>
  <g id="body">
    <path d="M 62 214 L 54 258 L 90 258 L 96 226 L 104 226 L 110 258 L 146 258 L 138 214 Z" fill="#3F6212" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <rect x="52" y="254" width="40" height="14" rx="7" fill="#1E293B" stroke="#0F172A" stroke-width="3.5"/>
    <rect x="108" y="254" width="40" height="14" rx="7" fill="#1E293B" stroke="#0F172A" stroke-width="3.5"/>
    <rect x="90" y="132" width="20" height="22" rx="6" fill="#F3C3A6" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 60 152 C 72 146, 128 146, 140 152 L 136 216 L 64 216 Z" fill="#1E293B" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 62 156 L 48 198" stroke="#F3C3A6" stroke-width="13" stroke-linecap="round"/>
    <path d="M 62 156 L 48 198" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 138 156 L 152 198" stroke="#F3C3A6" stroke-width="13" stroke-linecap="round"/>
    <path d="M 138 156 L 152 198" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="62" y="206" width="76" height="11" rx="4" fill="#F97316" stroke="#1E293B" stroke-width="2.5"/>
  </g>
  <g id="head">
    <path d="M 60 80 C 60 50, 140 50, 140 80 L 138 110 C 138 130, 118 142, 100 142 C 82 142, 62 130, 62 110 Z" fill="#F3C3A6" stroke="#1E293B" stroke-width="4"/>
  </g>
  <g id="face">
    <ellipse cx="80" cy="102" rx="9.5" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="81" cy="102" r="5" fill="#78350F"/>
    <ellipse cx="120" cy="102" rx="9.5" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="119" cy="102" r="5" fill="#78350F"/>
    <path d="M 68 90 L 89 93" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
    <path d="M 132 90 L 111 93" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
    <path d="M 88 122 Q 100 134 114 120" fill="none" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round"/>
  </g>
  <g id="hair-front">
    <path d="M 56 92 L 64 56 L 80 68 L 96 48 L 110 68 L 126 52 L 142 92 L 130 82 Q 100 74 70 82 Z" fill="#451A03" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="58" y="72" width="84" height="11" rx="5" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
    <polygon points="140,74 156,66 152,82" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
  </g>
</svg>`
  },

  rescue_boy: {
    label: "レスキュー隊員・ソウタ",
    roleHints: ["partner", "male"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back"></g>
  <g id="body">
    <path d="M 66 214 L 62 258 L 94 258 L 98 224 L 102 224 L 106 258 L 138 258 L 134 214 Z" fill="#EA580C" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <rect x="60" y="254" width="36" height="14" rx="7" fill="#1E293B" stroke="#0F172A" stroke-width="3.5"/>
    <rect x="104" y="254" width="36" height="14" rx="7" fill="#1E293B" stroke="#0F172A" stroke-width="3.5"/>
    <rect x="90" y="132" width="20" height="22" rx="6" fill="#F6C5A8" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 60 152 C 72 146, 128 146, 140 152 L 136 216 L 64 216 Z" fill="#F97316" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 76 150 L 76 216 M 124 150 L 124 216" stroke="#FEF08A" stroke-width="6"/>
    <rect x="64" y="196" width="72" height="9" fill="#FEF08A" stroke="#1E293B" stroke-width="2"/>
  </g>
  <g id="head">
    <path d="M 60 80 C 60 50, 140 50, 140 80 L 138 110 C 138 130, 118 142, 100 142 C 82 142, 62 130, 62 110 Z" fill="#FFD5BC" stroke="#1E293B" stroke-width="4"/>
  </g>
  <g id="face">
    <ellipse cx="80" cy="102" rx="9.5" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="81" cy="102" r="5" fill="#1E293B"/>
    <ellipse cx="120" cy="102" rx="9.5" ry="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="119" cy="102" r="5" fill="#1E293B"/>
    <path d="M 68 90 Q 80 86 90 91" fill="none" stroke="#1E293B" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M 132 90 Q 120 86 110 91" fill="none" stroke="#1E293B" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M 88 122 Q 100 135 112 122 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.8"/>
  </g>
  <g id="hair-front">
    <path d="M 58 92 C 56 48, 144 48, 142 92 L 132 78 Q 112 86 100 72 Q 88 86 68 78 Z" fill="#0F172A" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
  </g>
</svg>`
  },

  cafe_boy: {
    label: "カフェオーナー・ユウキ",
    roleHints: ["partner", "male"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back"></g>
  <g id="body">
    <path d="M 70 214 L 68 258 L 94 258 L 98 224 L 102 224 L 106 258 L 132 258 L 130 214 Z" fill="#1E293B" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>
    <rect x="64" y="254" width="32" height="14" rx="6" fill="#78350F" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="104" y="254" width="32" height="14" rx="6" fill="#78350F" stroke="#1E293B" stroke-width="3.5"/>
    <rect x="91" y="132" width="18" height="22" rx="6" fill="#FFE8DC" stroke="#1E293B" stroke-width="3.5"/>
    <path d="M 64 152 C 74 146, 126 146, 136 152 L 132 216 L 68 216 Z" fill="#FEF3C7" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 74 162 L 126 162 L 130 226 L 70 226 Z" fill="#92400E" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 134 156 L 146 190" stroke="#FEF3C7" stroke-width="11" stroke-linecap="round"/>
    <path d="M 134 156 L 146 190" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="136" y="182" width="18" height="18" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    <path d="M 142 176 Q 145 170 142 164" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
  </g>
  <g id="head">
    <path d="M 60 80 C 60 50, 140 50, 140 80 L 138 110 C 138 130, 118 142, 100 142 C 82 142, 62 130, 62 110 Z" fill="#FFE8DC" stroke="#1E293B" stroke-width="4"/>
  </g>
  <g id="face">
    <path d="M 72 103 Q 81 95 90 103" fill="none" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M 110 103 Q 119 95 128 103" fill="none" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round"/>
    <ellipse cx="69" cy="113" rx="5.5" ry="3" fill="#FB7185" opacity="0.45"/>
    <ellipse cx="131" cy="113" rx="5.5" ry="3" fill="#FB7185" opacity="0.45"/>
    <path d="M 90 121 Q 100 132 110 121 Z" fill="#FB7185" stroke="#1E293B" stroke-width="2.5"/>
  </g>
  <g id="hair-front">
    <path d="M 56 98 C 54 48, 146 48, 144 98 Q 128 84 114 90 Q 100 80 86 90 Q 72 84 56 98 Z" fill="#78350F" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
  </g>
</svg>`
  },

  child_boy: {
    label: "元気な男の子",
    roleHints: ["child"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back"></g>
  <g id="body">
    <path d="M 64 260 L 68 198 C 70 188, 130 188, 132 198 L 136 260 Z" fill="#F97316" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 72 260 L 76 214 L 124 214 L 128 260 Z" fill="#2563EB" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="84" y1="192" x2="86" y2="214" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/>
    <line x1="116" y1="192" x2="114" y2="214" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/>
    <circle cx="86" cy="216" r="3" fill="#FACC15" stroke="#1E293B" stroke-width="2"/>
    <circle cx="114" cy="216" r="3" fill="#FACC15" stroke="#1E293B" stroke-width="2"/>
  </g>
  <g id="head">
    <rect x="54" y="86" width="92" height="90" rx="44" fill="#FFE0D0" stroke="#1E293B" stroke-width="4.5"/>
  </g>
  <g id="face">
    <circle cx="78" cy="132" r="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
    <circle cx="80" cy="132" r="6" fill="#1E293B"/>
    <circle cx="82" cy="129" r="2.2" fill="#FFFFFF"/>
    <circle cx="122" cy="132" r="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
    <circle cx="120" cy="132" r="6" fill="#1E293B"/>
    <circle cx="122" cy="129" r="2.2" fill="#FFFFFF"/>
    <ellipse cx="66" cy="145" rx="6" ry="3.5" fill="#FB7185" opacity="0.5"/>
    <ellipse cx="134" cy="145" rx="6" ry="3.5" fill="#FB7185" opacity="0.5"/>
    <path d="M 88 151 Q 100 166 112 151 Z" fill="#F43F5E" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
  </g>
  <g id="hair-front">
    <path d="M 56 104 C 56 64, 144 64, 144 104 Z" fill="#EF4444" stroke="#1E293B" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 140 95 Q 164 95 168 104 Q 154 108 140 104 Z" fill="#DC2626" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 85 104 A 15 11 0 0 1 115 104 Z" fill="#FFE0D0" stroke="#1E293B" stroke-width="3"/>
    <path d="M 89 104 Q 96 112 103 104 Q 110 112 117 104" fill="none" stroke="#451A03" stroke-width="3.5" stroke-linecap="round"/>
  </g>
</svg>`
  },

  child_girl: {
    label: "可愛い女の子",
    roleHints: ["child"],
    svg: `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-svg">
  <g id="hair-back">
    <circle cx="48" cy="106" r="17" fill="#78350F" stroke="#1E293B" stroke-width="4"/>
    <circle cx="152" cy="106" r="17" fill="#78350F" stroke="#1E293B" stroke-width="4"/>
  </g>
  <g id="body">
    <path d="M 60 260 L 70 196 C 72 186, 128 186, 130 196 L 140 260 Z" fill="#FACC15" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 78 192 Q 100 210 122 192 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
  </g>
  <g id="head">
    <rect x="54" y="86" width="92" height="90" rx="44" fill="#FFE4D6" stroke="#1E293B" stroke-width="4.5"/>
  </g>
  <g id="face">
    <circle cx="78" cy="132" r="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
    <circle cx="79" cy="132" r="6" fill="#DB2777"/>
    <circle cx="77" cy="129" r="2.2" fill="#FFFFFF"/>
    <circle cx="122" cy="132" r="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
    <circle cx="121" cy="132" r="6" fill="#DB2777"/>
    <circle cx="119" cy="129" r="2.2" fill="#FFFFFF"/>
    <ellipse cx="66" cy="145" rx="6" ry="3.5" fill="#FB7185" opacity="0.55"/>
    <ellipse cx="134" cy="145" rx="6" ry="3.5" fill="#FB7185" opacity="0.55"/>
    <path d="M 89 151 Q 100 164 111 151 Z" fill="#FB7185" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
  </g>
  <g id="hair-front">
    <path d="M 54 118 C 52 76, 148 76, 146 118 Q 132 108 120 114 Q 108 106 100 114 Q 92 106 80 114 Q 68 108 54 118 Z" fill="#78350F" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="58" cy="100" r="5" fill="#F43F5E" stroke="#1E293B" stroke-width="2"/>
    <circle cx="142" cy="100" r="5" fill="#F43F5E" stroke="#1E293B" stroke-width="2"/>
  </g>
</svg>`
  }
};

window.HEROINE_KEYS = [
  "heroine_cute", "heroine_gyaru", "heroine_cool", "heroine_sporty",
  "heroine_ol", "heroine_celebrity", "heroine_nursery", "heroine_nurse"
];
window.MALE_PARTNER_KEYS = [
  "architect_boy", "senior_tobi", "rescue_boy", "cafe_boy"
];
// 互換エイリアス（性別で切り替える）
window.PARTNER_KEYS = window.HEROINE_KEYS;

/** 主人公候補（恋愛ヒロインは含めない） */
window.PLAYER_POOL = {
  male: ["worker_hero", "worker_veteran"],
  female: ["worker_girl", "worker_director"]
};

window.pickPlayerCharId = function pickPlayerCharId(gender) {
  const pool = PLAYER_POOL[gender === "female" ? "female" : "male"];
  return pool[Math.floor(Math.random() * pool.length)];
};

window.CHAR_META = {
  worker_hero: { no: 1, category: "worker", ageBand: "adult_male", heads: 2.6 },
  worker_veteran: { no: 2, category: "worker", ageBand: "mature_male", heads: 2.6 },
  worker_girl: { no: 3, category: "worker", ageBand: "adult_female", heads: 2.7 },
  worker_director: { no: 4, category: "worker", ageBand: "adult_female", heads: 2.8 },
  heroine_cute: { no: 5, category: "heroine", ageBand: "adult_female", heads: 2.9 },
  heroine_gyaru: { no: 6, category: "heroine", ageBand: "adult_female", heads: 2.9 },
  heroine_cool: { no: 7, category: "heroine", ageBand: "adult_female", heads: 3.0 },
  heroine_sporty: { no: 8, category: "heroine", ageBand: "adult_female", heads: 2.8 },
  heroine_ol: { no: 9, category: "heroine", ageBand: "adult_female", heads: 2.9 },
  heroine_celebrity: { no: 10, category: "heroine", ageBand: "adult_female", heads: 3.0 },
  heroine_nursery: { no: 11, category: "heroine", ageBand: "adult_female", heads: 2.9 },
  heroine_nurse: { no: 12, category: "heroine", ageBand: "adult_female", heads: 2.9 },
  architect_boy: { no: 15, category: "partner", ageBand: "adult_male", heads: 2.8 },
  senior_tobi: { no: 16, category: "partner", ageBand: "adult_male", heads: 2.7 },
  rescue_boy: { no: 17, category: "partner", ageBand: "adult_male", heads: 2.8 },
  cafe_boy: { no: 18, category: "partner", ageBand: "adult_male", heads: 2.8 },
  child_boy: { no: 13, category: "child", ageBand: "child", heads: 2.0 },
  child_girl: { no: 14, category: "child", ageBand: "child", heads: 2.0 }
};

window.pickCharKey = function pickCharKey(opts) {
  const o = opts || {};
  const role = o.role || "apprentice";
  const gender = o.gender || "male";
  const hair = o.hair != null ? o.hair : 0;
  const charId = o.charId || o.id;
  if (charId && CHAR_LIBRARY[charId]) return charId;
  if (role === "child" || o.age === "child") {
    return gender === "female" ? "child_girl" : "child_boy";
  }
  if (role === "partner" || role === "heroine") {
    return HEROINE_KEYS[Math.abs(hair) % HEROINE_KEYS.length];
  }
  if (role === "cm") return "worker_director";
  if (role === "foreman" || role === "solo" || role === "ceo" || role === "mentor") return "worker_veteran";
  if (gender === "female") {
    // 女性プレイヤー：施工管理寄りは director、それ以外は現場女子
    if (role === "director") return "worker_director";
    return "worker_girl";
  }
  return "worker_hero";
};

window._decorateCharSvg = function _decorateCharSvg(svg, unique) {
  let out = svg;
  if (unique !== false) {
    const uid = "c" + Math.random().toString(36).slice(2, 8);
    out = out.replace(/\bid="/g, `id="${uid}-`);
  }
  if (/class="[^"]*char-svg/.test(out)) {
    out = out.replace(/class="([^"]*char-svg[^"]*)"/, 'class="$1 piece-bounce"');
  } else {
    out = out.replace("<svg ", '<svg class="piece-bounce" ');
  }
  return out;
};

window.getWorkerSvg = function getWorkerSvg(opts) {
  const key = pickCharKey(opts);
  const entry = CHAR_LIBRARY[key];
  if (!entry) return _decorateCharSvg(CHAR_LIBRARY.worker_hero.svg);
  return _decorateCharSvg(entry.svg);
};

window.getCharSvgById = function getCharSvgById(id, unique) {
  const entry = CHAR_LIBRARY[id];
  if (!entry) return "";
  return _decorateCharSvg(entry.svg, unique);
};

/** マス移動時：1回だけ跳ねてから常時バウンスへ戻す */
window.triggerPieceStep = function triggerPieceStep(root) {
  const scope = root || document;
  const el = scope.querySelector("#ui-player-inner, #ui-char-row .char-slot:first-child .piece-bounce, .mini-worker .piece-bounce, svg.piece-bounce");
  if (!el) return;
  el.classList.remove("piece-bounce");
  el.classList.add("piece-step-once");
  const onEnd = () => {
    el.classList.remove("piece-step-once");
    el.classList.add("piece-bounce");
    el.removeEventListener("animationend", onEnd);
  };
  el.addEventListener("animationend", onEnd);
};
