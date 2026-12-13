export default function Waves({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
      <path className="wave-back" fill="currentColor"
        d="M0 75C120 115 240 115 360 75S600 35 720 75 960 115 1080 75 1320 35 1440 75V160H0Z" />
      <path className="wave-front" fill="currentColor"
        d="M0 110C120 65 240 65 360 110S600 155 720 110 960 65 1080 110 1320 155 1440 110V160H0Z" />
    </svg>
  );
}
