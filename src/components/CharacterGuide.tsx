import type { CharacterProfile } from '../data/scriptData';

interface CharacterGuideProps {
  characters: CharacterProfile[];
  onFilterScriptByCharacter: (speakerKey: string) => void;
}

const SPEAKER_MAP: Record<string, string> = {
  'Semar (Ismaya)': 'SEMAR',
  Gareng: 'GARENG',
  Petruk: 'PETRUK',
  Bagong: 'BAGONG',
  'Adipati Jagarwesi': 'ADIPATI JAGARWESI',
  'Bu Tini': 'BU TINI',
};

export function CharacterGuide({ characters, onFilterScriptByCharacter }: CharacterGuideProps) {
  return (
    <section
      id="tokoh"
      aria-labelledby="tokoh-heading"
      className="border-t border-[#141311]/10 bg-[#F1EFE9]/60 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-wide text-[#57534E]">
            Tokoh Utama · Sesuai Urutan Naskah
          </p>
          <h2
            id="tokoh-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#141311] sm:text-4xl"
          >
            Empat Sifat, Satu Tujuan
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#57534E]">
            Kenali peran setiap tokoh berdasarkan dialog dan petunjuk panggung asli dari Pasar
            Karang Tirta hingga Balai Desa.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {characters.map((character) => (
            <article
              key={character.name}
              className="flex flex-col overflow-hidden rounded-xl border border-[#141311]/10 bg-[#FAF9F6]"
            >
              {character.image && (
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#171614]">
                  <img
                    src={character.image}
                    alt={`Potret 3D ${character.name}`}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: character.objectPosition ?? 'center center' }}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-[#57534E]">
                  {character.role} · {character.trait}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-[#141311]">
                  {character.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#57534E]">
                  {character.description}
                </p>
                <p className="mt-4 border-t border-[#141311]/10 pt-3 text-sm italic text-[#141311]">
                  “{character.keyQuote}”
                </p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-[#57534E] tabular-nums">
                    {character.firstAppearance}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onFilterScriptByCharacter(SPEAKER_MAP[character.name] ?? 'SEMUA')
                    }
                    className="text-xs font-medium text-[#1E3A5F] underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                  >
                    Lihat dialog
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
