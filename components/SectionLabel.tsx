interface Props {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionLabel({ eyebrow, title, intro, align = 'left', light = false }: Props) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <header className={`${alignCls} max-w-3xl space-y-5`}>
      {eyebrow && (
        <p className={`text-[11px] uppercase tracking-widest2 ${light ? 'text-sand/75' : 'text-bronzeDark'}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`font-serif font-light text-[34px] sm:text-[44px] md:text-[52px] leading-[1.08] ${light ? 'text-sand' : 'text-anthracite-900'}`}>
        {title}
      </h2>
      {intro && (
        <p className={`text-[16px] sm:text-[17px] leading-[1.7] ${light ? 'text-sand/80' : 'text-anthracite-700'} max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
          {intro}
        </p>
      )}
    </header>
  );
}
