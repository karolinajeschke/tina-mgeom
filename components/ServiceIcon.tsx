// Service card icons. The client picks one by name in /admin (content/homepage.json);
// to offer a new icon, add it here and to the `icon` options in tina/config.ts.
const icons = {
  map: (
    <>
      <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z" />
      <path d="M9 4v14M15 6v14" />
    </>
  ),
  document: (
    <>
      <path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7l-4-4Z" />
      <path d="M14 3v4h4" />
      <path d="M9 12.5h6M9 16.5h4" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="7" />
      <path d="M12 1.5V5M12 19v3.5M1.5 12H5M19 12h3.5" />
      <circle cx="12" cy="12" r="1.4" fill="#fff" stroke="none" />
    </>
  ),
  network: (
    <>
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="12" cy="18" r="2" />
      <path d="M7 6h10M6.3 7.7 10.7 16.3M17.7 7.7 13.3 16.3" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s6.5-5.8 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.2 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </>
  ),
  checklist: (
    <>
      <path d="M9 5H6.5a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H15" />
      <path d="M9 4h6v3H9V4Z" />
      <path d="m9 13.5 2 2 4-4.5" />
    </>
  ),
};

export default function ServiceIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {icons[name as keyof typeof icons] ?? icons.map}
    </svg>
  );
}
