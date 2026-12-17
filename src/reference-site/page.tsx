'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Sun,
  Moon,
  Menu,
  X,
  Plus,
  MapPin,
  ChartNoAxesCombined,
  UsersRound,
  Maximize2,
} from 'lucide-react';
import { clients, services, steps, reviews, questions, campaigns, posters } from './content';
import { ReelPreview, ReelViewer, type Reel } from './Reel';
import { Enquiry } from './Enquiry';
import { WeatherLabel, useGayaWeather } from './GayaWeather';

const logo = '/assets/logo.svg';
const email = 'hello@inlitemedia.in';
const links = [
  ['Work', '#work'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Videos', '#videos'],
  ['Contact', '#contact'],
];
const socials = [
  ['Instagram', 'https://www.instagram.com/inlitemedia/'],
  ['LinkedIn', 'https://www.linkedin.com/company/inlitemedia/'],
  ['Facebook', 'https://www.facebook.com/people/Inlite-Media/61583128961822/'],
  ['WhatsApp', 'https://wa.me/919296977001'],
];
const order = [0, 1, 3, 2, 5, 6, 4, 7];
const clientLogos = [
  ['vastu-vihar', 'Vastu Vihar'],
  ['zipmart', 'ZipMart'],
  ['kl-gupta', 'KL Gupta Furniture World', 'tonal'],
  ['lord-bishnu', 'Lord Bishnu Real Estate Pvt. Ltd.', 'tonal'],
  ['sleepwell', 'Sleepwell', 'ribbon'],
  ['bhava', 'Bhava', 'tonal'],
  ['jeevika', 'Jeevika Hospital', 'tonal'],
  ['buddha-heritage', 'Buddha Heritage Resort & Banquet'],
  ['triveni', 'Triveni Almirah'],
  ['crystal', 'Crystal Furnitech', 'tonal'],
  ['ultrafresh', 'Ultrafresh Modular Solutions', 'tonal'],
] as const;

function Client({ n }: { n: number }) {
  return <img className="client" src={'/assets/l' + n + '.png'} alt={clients[n]} loading="lazy" />;
}
function Clock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    const tick = () => setTime(fmt.format(new Date()).toLowerCase());
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="clock">
      Gaya, Bihar <span>·</span> <b>{time}</b>
    </span>
  );
}
function NavLinks({ close, showVideos }: { close?: () => void; showVideos: () => void }) {
  return (
    <>
      {links.map(([label, href]) => (
        <a
          key={label}
          href={href}
          onClick={() => {
            close?.();
            if (href === '#videos' && location.hash === href) showVideos();
          }}
        >
          {label}
        </a>
      ))}
    </>
  );
}
const strands = Array.from({ length: 50 }, (_, i) => i / 49);

// Move the edges out of phase, keeping the centre clear for the headline.
function ribbon(u: number, t: number) {
  const left = t * 0.86 + u * 1.4;
  const right = t * 0.72 - u * 1.6;
  const y1 = 207 + u * 253 + 91 * Math.sin(left);
  const y2 = 510 + u * 64 + 117 * Math.sin(left - 1.92);
  const y3 = 409 - u * 209 + 98 * Math.sin(left - 3.45);
  const y4 = 415 - u * 192 + 106 * Math.cos(right - 3.5);
  const y5 = 525 + u * 35 + 115 * Math.cos(right - 1.8);
  const y6 = 230 + u * 238 + 95 * Math.cos(right);
  return `M-40 ${y1} C${203 + 74 * Math.sin(t * 0.6)} ${y2} 396 ${y3} 800 492 C1204 ${y4} ${1397 + 80 * Math.cos(t * 0.7)} ${y5} 1640 ${y6}`;
}
function HeroLight() {
  const group = useRef<SVGGElement>(null);
  useEffect(() => {
    const node = group.current!;
    const paths = Array.from(node.querySelectorAll('path'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const smallScreen = window.matchMedia('(max-width: 620px)');
    let visible = false,
      frame = 0,
      time = 0,
      last = 0;
    function paint(t: number) {
      paths.forEach((path, i) => path.setAttribute('d', ribbon(strands[i], t)));
    }
    function tick(now: number) {
      time += Math.min(now - last, 50) / 1000;
      last = now;
      paint(time);
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (reduced.matches || smallScreen.matches) {
        time = 0;
        paint(0);
        return;
      }
      if (visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(node.ownerSVGElement!);
    reduced.addEventListener('change', sync);
    smallScreen.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener('change', sync);
      smallScreen.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return (
    <svg className="lightwave" aria-hidden="true" viewBox="0 0 1600 600" preserveAspectRatio="none">
      <defs>
        <linearGradient id="silk" gradientUnits="userSpaceOnUse" x1="0" x2="1600">
          <stop stopColor="#bab3ff" stopOpacity=".62" />
          <stop offset=".20" stopColor="#9074ff" stopOpacity=".36" />
          <stop offset=".40" stopColor="#4938aa" stopOpacity="0" />
          <stop offset=".60" stopColor="#4938aa" stopOpacity="0" />
          <stop offset=".80" stopColor="#8175ff" stopOpacity=".38" />
          <stop offset="1" stopColor="#c0b6ff" stopOpacity=".66" />
        </linearGradient>
      </defs>
      <g ref={group} fill="none" stroke="url(#silk)" strokeWidth=".9">
        {strands.map((u) => (
          <path key={u} d={ribbon(u, 0)} opacity={0.55 - u * 0.42} />
        ))}
      </g>
    </svg>
  );
}
function Services() {
  return (
    <section id="services" className="pad">
      <div className="center">
        <span className="eyebrow">Services</span>
        <h2>
          Everything you need to
          <br />
          <em>grow your brand</em>
        </h2>
      </div>
      <div className="stack">
        {services.map(([title, ...tags], i) => (
          <article className="service" key={title} style={{ '--i': i } as CSSProperties}>
            <div className={'render art' + i} />
            <h3>{title}</h3>
            <div className="tags">
              {tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
const reels: Reel[] = [
  { file: 'carzspa', brand: 'CarzSpa Gaya', title: 'Offer ad', duration: '0:56' },
  { file: 'saffron-music', brand: 'Saffron Roof', title: 'Music reel', duration: '0:17' },
  { file: 'zipmart', brand: 'ZipMart', title: 'Concept reel', duration: '0:17' },
  { file: 'saffron', brand: 'Saffron Roof', title: 'Restaurant reel', duration: '0:18' },
];
const portfolio = [...reels, ...order.filter((n) => !reels.some((r) => r.brand === clients[n]))];

function ClientPreviews() {
  const [active, setActive] = useState<Reel | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, left: 0, down: false, moved: false });
  useEffect(() => {
    const row = rail.current!;
    let id = 0,
      t = 0,
      last = 0,
      position = 0,
      visible = false,
      introduced = false;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const reel = row.querySelectorAll<HTMLElement>('.reelScreen')[Math.floor(reels.length / 2)];
    function center() {
      row.scrollLeft =
        reel.getBoundingClientRect().left -
        row.getBoundingClientRect().left +
        row.scrollLeft +
        (reel.clientWidth - row.clientWidth) / 2;
      position = row.scrollLeft;
    }
    center();
    function sync() {
      cancelAnimationFrame(id);
      if (!visible || reduced.matches || document.hidden) return;
      last = performance.now();
      id = requestAnimationFrame(animate);
    }
    function animate(now: number) {
      const delta = Math.min(50, now - last);
      last = now;
      if (visible && !introduced) {
        introduced = true;
        t = now + 12000;
      }
      if (
        visible &&
        location.hash !== '#videos' &&
        !reduced.matches &&
        !drag.current.down &&
        !row.matches(':hover,:focus-within') &&
        now > t &&
        !document.querySelector('dialog[open]')
      ) {
        if (Math.abs(position - row.scrollLeft) > 2) position = row.scrollLeft;
        position += delta * 0.034;
        if (position >= row.scrollWidth / 2) position -= row.scrollWidth / 2;
        row.scrollLeft = position;
      }
      if (visible && !reduced.matches && !document.hidden) id = requestAnimationFrame(animate);
    }
    function pause() {
      t = performance.now() + 3500;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(row);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    row.addEventListener('pointerdown', pause);
    row.addEventListener('wheel', pause);
    return () => {
      cancelAnimationFrame(id);
      observer.disconnect();
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      row.removeEventListener('pointerdown', pause);
      row.removeEventListener('wheel', pause);
    };
  }, []);
  return (
    <>
      <div
        className="rail"
        ref={rail}
        tabIndex={0}
        aria-label="Client reels and previews"
        onClickCapture={(e) => {
          if (drag.current.moved && e.detail > 0) {
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('dialog')) return;
          drag.current.moved = false;
          if (e.pointerType === 'mouse' && e.button === 0) {
            drag.current = {
              x: e.clientX,
              left: e.currentTarget.scrollLeft,
              down: true,
              moved: false,
            };
          }
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.down) return;
          if (!d.moved && Math.abs(e.clientX - d.x) > 5) {
            d.moved = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          if (d.moved) e.currentTarget.scrollLeft = d.left + d.x - e.clientX;
        }}
        onPointerLeave={() => {
          if (!drag.current.moved) drag.current.down = false;
        }}
        onPointerUp={() => (drag.current.down = false)}
        onPointerCancel={() => (drag.current.down = false)}
        onLostPointerCapture={() => (drag.current.down = false)}
      >
        {[...portfolio, ...portfolio].map((item, i) => {
          const duplicate = i >= portfolio.length;
          return (
            <div
              key={i}
              className={typeof item === 'number' ? 'phone brand' + item : 'phone'}
              aria-hidden={duplicate}
            >
              {typeof item === 'number' ? (
                <div className="screen">
                  <div className="island" />
                  <div className="orbit" />
                  <Client n={item} />
                  <div className="phone-name">
                    {clients[item]}
                    <small>Brand preview</small>
                  </div>
                </div>
              ) : (
                <ReelPreview
                  reel={item}
                  duplicate={duplicate}
                  paused={active !== null}
                  onPlay={() => setActive(item)}
                />
              )}
            </div>
          );
        })}
      </div>
      {active && <ReelViewer reel={active} onClose={() => setActive(null)} />}
    </>
  );
}
function CaseStudies() {
  return (
    <div className="wrap caseGrid">
      {campaigns.map((c) => (
        <article className="study" key={c.brand}>
          <div className="caseTop">
            <div>
              <span className="eyebrow">{c.channel}</span>
              <b>{clients[c.brand]}</b>
            </div>
            <Client n={c.brand} />
          </div>
          <h3>{c.title}</h3>
          <dl>
            <dt>Goal</dt>
            <dd>{c.goal}</dd>
            <dt>Approach</dt>
            <dd>{c.approach}</dd>
            <dt>{c.outcome}</dt>
            <dd>{c.result}</dd>
          </dl>
        </article>
      ))}
    </div>
  );
}
function PosterGallery() {
  const [selected, setSelected] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const current = posters[selected];
  function advance(delta: number) {
    setSelected((n) => (n + delta + posters.length) % posters.length);
  }
  return (
    <div className="wrap posterGrid">
      {posters.map((poster, i) => (
        <button
          key={poster.file}
          className="posterCard"
          aria-label={'View ' + poster.brand + ' poster'}
          onClick={() => {
            setSelected(i);
            viewer.current?.showModal();
          }}
        >
          <img
            src={'/assets/' + poster.file + '.webp'}
            alt={poster.alt}
            loading="lazy"
            width={900}
            height={1200}
          />
          <span>
            {poster.brand}
            <Maximize2 size={18} />
          </span>
        </button>
      ))}
      <dialog
        className="posterViewer"
        ref={viewer}
        aria-label="Poster viewer"
        onClick={(e) => {
          if (e.target === e.currentTarget) viewer.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') advance(1);
          if (e.key === 'ArrowLeft') advance(-1);
        }}
      >
        <div>
          <div className="viewerTop">
            <h3 aria-live="polite">{current.brand}</h3>
            <button aria-label="Close poster" onClick={() => viewer.current?.close()}>
              <X />
            </button>
          </div>
          <img src={'/assets/' + current.file + '.webp'} alt={current.alt} />
          <div className="viewerControls">
            <button aria-label="Previous poster" onClick={() => advance(-1)}>
              <ArrowLeft />
            </button>
            <span>
              {selected + 1} / {posters.length}
            </span>
            <button aria-label="Next poster" onClick={() => advance(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
const categories = ['Reels & previews', 'Ad case studies', 'Brand posters'];
function Work({ videoVisit }: { videoVisit: number }) {
  const [category, setCategory] = useState(0);
  useEffect(() => {
    if (videoVisit) setCategory(0);
  }, [videoVisit]);
  return (
    <section id="work" className="pad stars">
      <div className="wrap">
        <div className="rule">
          <span>Recent work</span>
          {category === 1 && <span>Campaign previews</span>}
          {category === 2 && <span>Design previews</span>}
        </div>
        <h2 className="bold">
          Some of <span>our work</span>.
        </h2>
        <div id="videos" className="workFilter" role="group" aria-label="Work category">
          {categories.map((name, i) => (
            <button
              key={name}
              aria-pressed={category === i}
              aria-controls="workPanel"
              onClick={() => setCategory(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div id="workPanel" role="region" aria-label={categories[category]}>
        {category === 0 ? (
          <ClientPreviews key={videoVisit} />
        ) : category === 1 ? (
          <CaseStudies />
        ) : (
          <PosterGallery />
        )}
      </div>
    </section>
  );
}
function Process({ open }: { open: () => void }) {
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = list.current!;
    function update() {
      const bounds = node.getBoundingClientRect();
      const n = Math.max(0, Math.min(bounds.height, innerHeight * 0.58 - bounds.top));
      node.style.setProperty('--progress', n + 'px');
      Array.from(node.children).forEach((child, i) =>
        child.classList.toggle(
          'active',
          i === 0 || child.getBoundingClientRect().top < innerHeight * 0.58,
        ),
      );
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <section id="process" className="wrap pad split">
      <div className="intro">
        <h2>
          From first call
          <br />
          to launch.
        </h2>
        <p>
          From our first conversation to your first campaign, onboarding typically takes 7 to 10
          business days.
        </p>
        <button className="pill" onClick={open}>
          Book an intro call{' '}
          <i>
            <ArrowUpRight />
          </i>
        </button>
      </div>
      <div className="steps" ref={list}>
        {steps.map(([title, desc], i) => (
          <article key={title}>
            <span>0{i + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function Reviews() {
  const [index, setIndex] = useState(0);
  const start = useRef(0);
  const shift = (amount: number) => setIndex((n) => (n + amount + reviews.length) % reviews.length);
  return (
    <section id="reviews" className="pad">
      <div className="wrap headline">
        <h2>Word on the street</h2>
        <div className="controls">
          <button aria-label="Previous review" onClick={() => shift(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next review" onClick={() => shift(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div
        className="reviews"
        aria-live="polite"
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = start.current - e.changedTouches[0].clientX;
          if (Math.abs(dx) > 45) shift(Math.sign(dx));
        }}
      >
        {[-1, 0, 1, 2].map((offset) => {
          const r = reviews[(index + offset + reviews.length) % reviews.length];
          return (
            <article
              className="review"
              key={index + '-' + offset}
              aria-hidden={offset < 0 || offset > 1}
            >
              <div>
                <strong>“</strong>
                <Client n={r.brand} />
              </div>
              <h3>{r.headline}</h3>
              <p>{r.body}</p>
              <b>{clients[r.brand]}</b>
              <small>{r.location}</small>
            </article>
          );
        })}
      </div>
    </section>
  );
}
function Faq() {
  const [active, setActive] = useState(-1);
  return (
    <section id="faq" className="stars pad">
      <div className="wrap split">
        <div>
          <span className="eyebrow">FAQ</span>
          <h2 className="bold">
            Questions,
            <br />
            answered.
          </h2>
          <div className="dolls" role="img" aria-label="Two felt astronauts looking at a tablet">
            <div className="render art5" />
          </div>
        </div>
        <div>
          {questions.map(([q, a], i) => (
            <article key={q}>
              <button
                aria-expanded={active === i}
                aria-controls={'answer' + i}
                onClick={() => setActive(active === i ? -1 : i)}
              >
                {q}
                <i>
                  <Plus />
                </i>
              </button>
              <div className="answer" id={'answer' + i} aria-hidden={active !== i}>
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Footer({ open, showVideos }: { open: () => void; showVideos: () => void }) {
  const [copied, setCopied] = useState(false);
  const weather = useGayaWeather();
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const r = document.createRange();
      r.selectNodeContents(document.querySelector('#mail')!);
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(r);
      if (!document.execCommand('copy')) return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return (
    <footer id="contact">
      <div className="temple" aria-hidden="true" />
      <h2>Ready to turn some heads?</h2>
      <div className="actions">
        <button className="pill" onClick={open}>
          Start a project{' '}
          <i>
            <ArrowUpRight />
          </i>
        </button>
        <span>or email</span>{' '}
        <a id="mail" href={'mailto:' + email}>
          {email}
        </a>{' '}
        <button className="copy" onClick={copy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="footerBody">
        <div className="lined" role="img" aria-label="Inlite Media" />
        <div>
          <span className="eyebrow">Go on, take a gander.</span>
          <NavLinks showVideos={showVideos} />
        </div>
        <div>
          <span className="eyebrow">Socials</span>
          {socials.map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer">
              {name} <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </div>
      <div className="baseline">
        <div>
          <Clock />
          {weather && <WeatherLabel weather={weather} />}
        </div>
        <span suppressHydrationWarning>
          © {new Date().getFullYear()} Inlite Media, Gaya, Bihar
        </span>
      </div>
    </footer>
  );
}
export default function Home() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [menu, setMenu] = useState(false);
  const [light, setLight] = useState(false);
  const [more, setMore] = useState(false);
  const [videoVisit, setVideoVisit] = useState(0);
  function showVideos() {
    setVideoVisit((n) => n + 1);
  }
  useEffect(() => {
    function onHash() {
      if (location.hash === '#videos') showVideos();
    }
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => {
    setLight(localStorage.getItem('theme') === 'light');
  }, []);
  function open() {
    setMenu(false);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }
  return (
    <div id="top" className={light ? 'site light' : 'site'}>
      <header
        className="wrap"
        onKeyDown={(e) => {
          if (e.key === 'Escape') setMenu(false);
        }}
      >
        <a href="#top" aria-label="Inlite Media home">
          <img src={logo} alt="Inlite Media" className="logo" />
        </a>
        <nav className={menu ? 'show' : ''}>
          <NavLinks showVideos={showVideos} close={() => setMenu(false)} />
        </nav>
        <div className="tools">
          <button
            className="toggle"
            role="switch"
            aria-label="Light theme"
            aria-checked={light}
            onClick={() => {
              setLight(!light);
              localStorage.setItem('theme', light ? 'dark' : 'light');
            }}
          >
            <Sun />
            <Moon />
          </button>
          <Clock />
          <button className="pill" onClick={open}>
            Start a project{' '}
            <i>
              <ArrowUpRight />
            </i>
          </button>
          <button
            className="mobile"
            aria-label="Navigation menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section className="hero">
          <HeroLight />
          <div className="mithila" aria-hidden="true" />
          <div className="badge">Marketing that actually works</div>
          <h1>
            Get more than <br className="phonebreak" />
            just clicks,
            <br />
            get <em>customers</em>
          </h1>
          <button className="consult" onClick={open}>
            Get Free Consultation
          </button>
        </section>
        <section className="clients" id="clients">
          <h2 className="wrap">In good company</h2>
          <div className="marquee">
            {[0, 1].map((i) => (
              <div key={i} aria-hidden={i !== 0}>
                {clientLogos.map(([file, name, tone]) => (
                  <div key={file}>
                    <img
                      src={'/assets/clients/' + file + '.webp'}
                      alt={name}
                      className={['client', file, tone].join(' ')}
                      loading="lazy"
                    />
                  </div>
                ))}
                {order.map((n) => (
                  <div key={n}>
                    <Client n={n} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
        <section id="about" className="wrap pad">
          <div className="headline">
            <h2>Hey, we’re Inlite Media.</h2>
          </div>
          <div className="about">
            <div className="picture">
              <img
                src="/assets/inlite-team.webp"
                width="1254"
                height="1254"
                alt="The five members of the Inlite Media team together under marigold garlands and warm lights"
                decoding="async"
                loading="lazy"
              />
              <span>
                <img src={logo} alt="" />
              </span>
            </div>
            <div>
              <p>
                We’re a creative marketing team from Gaya, Bihar. We help local businesses find
                their voice, build a brand people recognise and reach new customers through content
                and campaigns.
              </p>
              <div className="facts">
                {[
                  ['Based in', 'Gaya', 'Bihar'],
                  ['Brands served', '10+', 'Brands'],
                  ['Organic views', '500K+', 'Across client channels'],
                ].map(([key, num, desc], i) => (
                  <div key={key}>
                    <span>
                      {key}
                      {
                        [
                          <MapPin key="p" />,
                          <UsersRound key="u" />,
                          <ChartNoAxesCombined key="c" />,
                        ][i]
                      }
                    </span>
                    <b>{num}</b>
                    <small>{desc}</small>
                  </div>
                ))}
              </div>
              {more && (
                <p className="extra" id="story">
                  Inlite started with a group of friends who wanted to do something for the
                  businesses we grew up around. We know how people in Bihar discover a new
                  restaurant, choose a home or find a service they trust. That local knowledge
                  shapes the stories we tell and the campaigns we run.
                </p>
              )}
              <button className="pill" aria-expanded={more} onClick={() => setMore(!more)}>
                {more ? 'Show less' : 'More about us'}
                <i>
                  <ArrowUpRight />
                </i>
              </button>
            </div>
          </div>
        </section>
        <Services />
        <Work videoVisit={videoVisit} />
        <Process open={open} />
        <Reviews />
        <Faq />
      </main>
      <Footer open={open} showVideos={showVideos} />
      <Enquiry dialog={dialog} />
    </div>
  );
}
