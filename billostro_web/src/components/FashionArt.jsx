function Background({ children, className = '' }) {
  return (
    <div className={`relative overflow-hidden rounded-[28px] bg-[#ece9e6] ${className}`}>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.45),rgba(255,255,255,0.1))]" />
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.95),transparent_24%),radial-gradient(circle_at_78%_28%,rgba(17,17,17,0.06),transparent_20%),linear-gradient(180deg,rgba(17,17,17,0.02),transparent_60%)]" />
      {children}
    </div>
  )
}

function DressArt() {
  return (
    <Background className="flex items-center justify-center">
      <svg viewBox="0 0 420 560" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="dressFold" x1="0" x2="1">
            <stop offset="0%" stopColor="#0b0b0b" />
            <stop offset="55%" stopColor="#222222" />
            <stop offset="100%" stopColor="#040404" />
          </linearGradient>
        </defs>
        <path
          d="M206 110c-22 12-35 34-40 57l-17 17 21 31-8 28 19 32-4 183c0 18 15 32 33 32h5c18 0 33-14 33-32l-4-183 19-32-8-28 21-31-17-17c-5-23-18-45-40-57h-13Z"
          fill="url(#dressFold)"
        />
        <path
          d="M182 170c20 12 39 18 55 18-2-28 6-53 21-76"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M210 124v330"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="2"
        />
        <path
          d="M159 307c34 8 68 8 102 0"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="4"
        />
      </svg>
      {/* <div className="absolute bottom-5 left-5 rounded-full border border-black/10 bg-white/80 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-black/55">
        Dresses
      </div> */}
    </Background>
  )
}

function TopArt() {
  return (
    <Background className="flex items-center justify-center">
      <svg viewBox="0 0 420 420" className="absolute inset-0 h-full w-full">
        <path
          d="M127 131c28 18 58 29 83 29 25 0 55-11 83-29l27 43-34 28-12 92H146l-12-92-34-28 27-43Z"
          fill="#171717"
        />
        <path
          d="M179 148c12 12 22 18 31 18s19-6 31-18"
          fill="none"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M155 206l55 31 55-31"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M153 208h114v91H153z" fill="#232323" opacity="0.78" />
      </svg>
      <div className="absolute bottom-5 left-5 rounded-full border border-black/10 bg-white/80 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-black/55">
        Tops
      </div>
    </Background>
  )
}

function ModelArt() {
  return (
    <Background className="flex items-center justify-center">
      <svg viewBox="0 0 420 420" className="absolute inset-0 h-full w-full">
        <path d="M205 88c18 0 32 14 32 32s-14 32-32 32-32-14-32-32 14-32 32-32Z" fill="#121212" />
        <path
          d="M169 162c18-20 38-24 71-24 27 0 47 5 62 22l-17 55-13 78-14 82H151l-14-82-13-78-17-55c15-16 35-18 62-18Z"
          fill="#1d1d1d"
        />
        <path d="M171 176c18 18 30 28 38 28 8 0 20-10 38-28" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="5" />
        <path d="M171 247c23 7 54 7 77 0" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
        <path d="M164 335h93" stroke="rgba(255,255,255,0.12)" strokeWidth="4" />
        <circle cx="209" cy="145" r="12" fill="rgba(255,255,255,0.07)" />
      </svg>
      <div className="absolute bottom-5 left-5 rounded-full border border-black/10 bg-white/80 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-black/55">
        Y2K fits
      </div>
    </Background>
  )
}

function BlazerArt() {
  return (
    <Background className="flex items-center justify-center rounded-[24px]">
      <svg viewBox="0 0 420 520" className="absolute inset-0 h-full w-full">
        <path
          d="M168 96c14 4 26 16 33 34l9 23 13-23c7-18 19-30 33-34l58 40-24 80 6 242h-220l6-242-24-80 58-40Z"
          fill="#d9d2c2"
        />
        <path d="M201 154l-28 56 26 42-24 36 30 128" fill="none" stroke="rgba(17,17,17,0.2)" strokeWidth="5" />
        <path d="M219 154l28 56-26 42 24 36-30 128" fill="none" stroke="rgba(17,17,17,0.2)" strokeWidth="5" />
        <path d="M176 188l34 30 34-30" fill="none" stroke="rgba(17,17,17,0.5)" strokeWidth="3" />
      </svg>
    </Background>
  )
}

function DrapeArt() {
  return (
    <Background className="flex items-center justify-center">
      <svg viewBox="0 0 420 520" className="absolute inset-0 h-full w-full">
        <path
          d="M164 96h92v42l36 22-20 48 13 196H135l13-196-20-48 36-22V96Z"
          fill="#bca98a"
        />
        <path d="M181 126v308" stroke="rgba(255,255,255,0.22)" strokeWidth="6" />
        <path d="M210 126v308" stroke="rgba(0,0,0,0.16)" strokeWidth="3" />
        <path d="M239 126v308" stroke="rgba(255,255,255,0.16)" strokeWidth="4" />
      </svg>
    </Background>
  )
}

function TabiArt() {
  return (
    <Background className="flex items-center justify-center">
      <svg viewBox="0 0 420 420" className="absolute inset-0 h-full w-full">
        <path d="M135 260c22-48 63-84 120-92 31-5 50 4 62 20l-16 17c-15 15-20 42-17 82l2 22h-91c-26 0-47-12-60-35Z" fill="#191919" />
        <path d="M187 153l17 95" stroke="rgba(255,255,255,0.22)" strokeWidth="7" strokeLinecap="round" />
        <path d="M214 150l6 98" stroke="rgba(255,255,255,0.1)" strokeWidth="7" strokeLinecap="round" />
        <path d="M246 154l-2 89" stroke="rgba(255,255,255,0.16)" strokeWidth="7" strokeLinecap="round" />
      </svg>
      <div className="absolute bottom-5 left-5 rounded-full border border-black/10 bg-white/80 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-black/55">
        Tabi
      </div>
    </Background>
  )
}

function PufferArt() {
  return (
    <Background className="flex items-center justify-center">
      <svg viewBox="0 0 420 520" className="absolute inset-0 h-full w-full">
        <path
          d="M174 100c12-11 26-17 38-17s26 6 38 17l35 33c11 11 17 25 17 39v146c0 31-21 58-50 65l-11 86h-88l-11-86c-29-7-50-34-50-65V172c0-14 6-28 17-39l35-33Z"
          fill="#bcc0a0"
        />
        <path d="M158 194h104" stroke="rgba(255,255,255,0.16)" strokeWidth="6" />
        <path d="M150 245h120" stroke="rgba(255,255,255,0.12)" strokeWidth="6" />
        <path d="M155 300h110" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
        <path d="M210 100v326" stroke="rgba(17,17,17,0.12)" strokeWidth="2" />
      </svg>
    </Background>
  )
}

function ModelCardArt() {
  return (
    <Background className="flex items-center justify-center">
      <svg viewBox="0 0 420 520" className="absolute inset-0 h-full w-full">
        <path d="M204 92c18 0 32 14 32 32s-14 32-32 32-32-14-32-32 14-32 32-32Z" fill="#0f0f0f" />
        <path d="M161 166c16-20 34-27 43-27 8 0 26 7 42 27l14 80 24 158H123l24-158 14-80Z" fill="#232323" />
        <path d="M146 184h124" stroke="rgba(255,255,255,0.13)" strokeWidth="6" />
        <path d="M144 270h128" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
      </svg>
      <div className="absolute bottom-5 left-5 rounded-full border border-black/10 bg-white/80 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-black/55">
        Model
      </div>
    </Background>
  )
}

export default function FashionArt({ variant, className = '' }) {
  const styles = {
    dress: <DressArt />,
    top: <TopArt />,
    model: <ModelArt />,
    blazer: <BlazerArt />,
    drape: <DrapeArt />,
    tabi: <TabiArt />,
    puffer: <PufferArt />,
    full: <ModelCardArt />,
  }

  return <div className={className}>{styles[variant] ?? styles.full}</div>
}
