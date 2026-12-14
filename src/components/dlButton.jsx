const styles = {
  stone:
    'bg-[#6f6f6f] hover:bg-[#7a86c2] shadow-[inset_-4px_-4px_0_0_#373737,inset_4px_4px_0_0_#a8a8a8,0_0_0_4px_#000]',
  grass:
    'bg-[#4f8a2e] hover:bg-[#5fa238] shadow-[inset_-4px_-4px_0_0_#2e5a17,inset_4px_4px_0_0_#7bc24a,0_0_0_4px_#000]',
};

export default function DownloadButton({ path, text, variant = 'stone' }) {
  return (
    <a
      href={path}
      download
      className={`inline-block px-8 py-3 text-center text-lg font-bold text-white
        [text-shadow:2px_2px_0_#3f3f3f] active:translate-y-0.5 ${styles[variant]}`}
    >
      {text}
    </a>
  );
}
