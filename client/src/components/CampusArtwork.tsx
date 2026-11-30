/** Local vector artwork: no external image or font requests. */
export default function CampusArtwork({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 480 300" fill="none" aria-hidden="true">
      <circle cx="278" cy="137" r="110" fill="#CCEDE5" />
      <circle cx="384" cy="63" r="22" fill="#F4C667" />
      <path d="M48 250H448M78 268H412" stroke="#8DBAAF" strokeWidth="2" strokeLinecap="round" />
      <path d="M123 146L273 92L407 146" fill="#B5D8D0" />
      <path d="M150 148H387V250H150V148Z" fill="#F2F8F5" />
      <path d="M242 110H297V250H242V110Z" fill="#D7EAE3" />
      <path d="M228 111L269 73L310 111H228Z" fill="#216B64" />
      <path d="M269 73V44M269 44L296 53L269 62" stroke="#216B64" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="269" cy="135" r="14" fill="white" stroke="#216B64" strokeWidth="3" />
      <path d="M269 126V135L276 139" stroke="#216B64" strokeWidth="2" strokeLinecap="round" />
      {[170, 203, 316, 349].map(x => <path key={x} d={`M${x} 171H${x + 17}V195H${x}ZM${x} 212H${x + 17}V236H${x}Z`} fill="#7EAEA3" />)}
      <path d="M257 250V215C257 199 282 199 282 215V250" fill="#216B64" />
      <path d="M232 250H306L323 268H213L232 250Z" fill="#A4C8BC" />
      <path d="M100 249V191M415 249V179" stroke="#48796D" strokeWidth="5" />
      <ellipse cx="100" cy="179" rx="29" ry="40" fill="#4D9580" />
      <ellipse cx="415" cy="168" rx="25" ry="37" fill="#78AF91" />
      <path d="M61 88H155V134H92L76 147V134H61V88Z" fill="white" />
      <path d="M78 104H135M78 117H116" stroke="#87B6A6" strokeWidth="4" strokeLinecap="round" />
      <path d="M326 39L334 34L342 39M351 95L359 90L367 95" stroke="#7DAA9E" strokeWidth="2" strokeLinecap="round" />
      <circle cx="178" cy="70" r="5" fill="#F4C667" />
      <path d="M54 223L64 213M54 213L64 223" stroke="#8DBAAF" strokeWidth="2" />
    </svg>
  );
}
