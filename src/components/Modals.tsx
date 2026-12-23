import React, { useEffect, useRef, useState } from 'react';
import { X, ExternalLink, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { assetUrl, photoUrl, thumbUrl } from '../data/format';
import type { CardLang, Country, Deck, TripPhoto } from '../data/types';
import { PhotoCredit } from './PhotoCredit';

export const FlightsProofModal: React.FC<{ deck: Deck; onClose: () => void }> = ({ deck, onClose }) => (
  <div className="modal-backdrop" onClick={onClose}>
    <div
      className="modal-panel flights-modal"
      onClick={(e) => e.stopPropagation()}
      role="dialog"
      aria-label="Flight details"
    >
      <div className="modal-head">
        <div>
          <h2>Flights: {deck.shortLabel}</h2>
          <p className="modal-sub">May 7-28, 2027. Prices in Canadian dollars, per person.</p>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
      </div>

      <div className={`flights-modal-body ${deck.flightProofImage ? '' : 'no-image'}`}>
        {deck.flightProofImage && (
          <img
            src={assetUrl(deck.flightProofImage)}
            alt="Google Flights results for May 2027, captured December 7, 2026"
            className="flights-proof-img"
          />
        )}
        <div className="flights-compare-list">
          {deck.flightDetails.map((f) => (
            <div key={f.title} className={`fc-row ${f.main ? 'highlight' : ''}`}>
              <strong>{f.title}</strong>
              {f.lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
          ))}
          <a href={deck.flightSearchUrl} target="_blank" rel="noreferrer" className="primary-btn modal-link">
            Open Google Flights <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </div>
  </div>
);

interface DietaryCard {
  label: string;
  country: Country;
  card: React.ReactNode;
  tips: { title: string; text: string }[];
}

const DIETARY_CARDS: Record<CardLang, DietaryCard> = {
  zh: {
    label: 'Mandarin',
    country: 'china',
    card: (
    <div className="mandarin-card-box" lang="zh-Hans">
      <p className="zh-lead">您好！因为宗教和饮食习惯，我吃素食（或只吃有鳞片的鱼）：</p>
      <p className="zh-line no">
        <strong>完全不能吃：</strong>
        任何肉类（猪肉、牛肉、羊肉、鸡肉、鸭肉）、<strong>猪油、牛油（包括牛油火锅底料）</strong>
        、肉汤/鸡汤
      </p>
      <p className="zh-line no">
        <strong>完全不能吃海鲜贝类：</strong>
        虾、蟹、贝壳、牡蛎、<strong>蚝油</strong>、虾酱、虾皮，以及无鳞鱼（鲶鱼、鳗鱼、剑骨鱼）
      </p>
      <p className="zh-line yes">
        <strong>可以吃：</strong>
        所有蔬菜、豆腐、菌菇、鸡蛋、米饭、面条，以及<strong>纯植物油/清油</strong>
        炒菜或火锅；如点鱼，只能吃有鳞片的鱼（<strong>草鱼、鲤鱼、鲈鱼</strong>）
      </p>
      <p className="zh-foot">
        请使用<strong>纯植物油（清油）</strong>烹饪，不要放牛油、猪油、蚝油、肉末或肉汤。非常感谢！
      </p>
    </div>
    ),
    tips: [
      { title: 'Look for 清真', text: 'Halal kitchens never use pork or lard. The best noodles and hotpot in Beijing and Xi\'an are halal anyway.' },
      { title: 'Fish with scales', text: 'Grass carp (草鱼), carp (鲤鱼) and sea bass (鲈鱼) are fine. Skip catfish and eel, and say no oyster sauce (不要蚝油).' },
    ],
  },
  id: {
    label: 'Bahasa Indonesia',
    country: 'indonesia',
    card: (
    <div className="mandarin-card-box" lang="id">
      <p className="zh-lead">
        Halo! Karena alasan agama, saya makan vegetarian atau hanya ikan bersisik (tanpa
        daging &amp; kerang):
      </p>
      <p className="zh-line no">
        <strong>TIDAK BISA MAKAN:</strong> Semua daging (sapi, ayam, babi, bebek),{' '}
        <strong>terasi / belacan</strong>, udang, kepiting, cumi-cumi, kerang, saus tiram,
        kecap ikan, kaldu daging/ayam.
      </p>
      <p className="zh-line yes">
        <strong>BISA MAKAN:</strong> Sayuran, tahu, tempe, telur, nasi, mie (tanpa kaldu
        daging), dan <strong>ikan bersisik</strong> (kakap, tuna, mahi-mahi) dengan minyak
        nabati.
      </p>
      <p className="zh-foot">
        Tolong masak <strong>tanpa terasi, tanpa daging, dan tanpa udang/kerang</strong>.
        Terima kasih banyak!
      </p>
    </div>
    ),
    tips: [
      { title: 'Main thing to watch: terasi', text: 'Shrimp paste goes into most sambal, gado-gado and stir-fried greens. Show the card first at warungs and on treks.' },
      { title: 'Easy staples', text: 'Java and Lombok are mostly Muslim, so pork is rare. Grilled snapper (ikan bakar), tempeh and tofu are everywhere.' },
    ],
  },
  vi: {
    label: 'Vietnamese',
    country: 'vietnam',
    card: (
      <div className="mandarin-card-box" lang="vi">
        <p className="zh-lead">Xin chào! Vì lý do tôn giáo, tôi ăn chay hoặc chỉ ăn cá có vảy.</p>
        <p className="zh-line no">
          <strong>KHÔNG ĂN ĐƯỢC:</strong> thịt heo, thịt bò, thịt gà, mỡ heo, tôm, cua, mực, sò ốc, mắm tôm, dầu
          hào, nước dùng xương.
        </p>
        <p className="zh-line yes">
          <strong>ĂN ĐƯỢC:</strong> rau, đậu hũ, nấm, trứng, cơm, bún, cá có vảy (cá chép, cá hồng), nấu bằng dầu
          thực vật.
        </p>
        <p className="zh-foot">Cảm ơn rất nhiều!</p>
      </div>
    ),
    tips: [
      { title: 'The magic word is "chay"', text: 'Quán chay means a Buddhist vegetarian kitchen: no meat, no lard, usually no fish sauce.' },
      { title: 'Assume the broth is meat', text: 'Noodle soups are built on pork or beef bones. Go for dry noodles, tofu or grilled fish instead.' },
    ],
  },
  th: {
    label: 'Thai',
    country: 'thailand',
    card: (
      <div className="mandarin-card-box" lang="th">
        <p className="zh-lead">สวัสดี เนื่องจากเหตุผลทางศาสนา เรากินมังสวิรัติหรือปลาที่มีเกล็ดเท่านั้น</p>
        <p className="zh-line no">
          <strong>กินไม่ได้:</strong> หมู เนื้อวัว ไก่ น้ำมันหมู กุ้ง ปู ปลาหมึก หอย กะปิ ซอสหอยนางรม น้ำซุปกระดูก
        </p>
        <p className="zh-line yes">
          <strong>กินได้:</strong> ผัก เต้าหู้ เห็ด ไข่ ข้าว เส้น และปลาที่มีเกล็ด (ปลากะพง ปลานิล) ใช้น้ำมันพืช
        </p>
        <p className="zh-foot">ขอบคุณมาก</p>
      </div>
    ),
    tips: [
      { title: 'Look for the yellow เจ flag', text: 'It means "jay": strict Buddhist vegan, so no meat, seafood, fish sauce or shrimp paste.' },
      { title: 'Curry paste has shrimp in it', text: 'So does som tam. Ask at the raft house ahead of time so they can cook without it.' },
    ],
  },
};

export const KosherCardModal: React.FC<{
  langs: CardLang[];
  country?: Country;
  onClose: () => void;
}> = ({ langs, country, onClose }) => {
  const [lang, setLang] = useState<CardLang>(
    langs.find((l) => DIETARY_CARDS[l].country === country) ?? langs[0],
  );
  const active = DIETARY_CARDS[lang];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel kosher-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Dietary card"
      >
        <div className="modal-head">
          <div>
            <h2>{active.label} dietary card</h2>
            <p className="modal-sub">
              Show this at a restaurant. It says vegetarian, or fish with scales only. Machine-written, so have a
              native speaker check it.
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {langs.length > 1 && (
          <div className="modal-tab-row">
            <div className="seg-control" role="tablist" aria-label="Dietary card language">
              {langs.map((l) => (
                <button
                  key={l}
                  type="button"
                  role="tab"
                  aria-selected={l === lang}
                  className={`seg-opt ${l === lang ? 'active' : ''}`}
                  onClick={() => setLang(l)}
                >
                  {DIETARY_CARDS[l].label}
                </button>
              ))}
            </div>
          </div>
        )}

        {active.card}
        <div className="kosher-quick-grid">
          {active.tips.map((t) => (
            <div key={t.title}>
              <strong>{t.title}</strong>
              <span>{t.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const PhotoLightbox: React.FC<{
  photos: TripPhoto[];
  photoIdx: number;
  onChangeIdx: (idx: number) => void;
  onJumpToActivity: (slideId: string, activityIdx: number) => void;
  onClose: () => void;
}> = ({ photos, photoIdx, onChangeIdx, onJumpToActivity, onClose }) => {
  const total = photos.length;
  const safeIdx = ((photoIdx % total) + total) % total;
  const photo = photos[safeIdx];
  const photoSrc = photoUrl(photo.photo);
  const activeThumbRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    activeThumbRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
    // Preload immediate neighbor full-size photos so arrowing through lightbox is instant
    const nextPhoto = photos[(safeIdx + 1) % total];
    const prevPhoto = photos[(safeIdx - 1 + total) % total];
    if (nextPhoto) {
      const n = new Image();
      n.src = photoUrl(nextPhoto.photo);
    }
    if (prevPhoto) {
      const p = new Image();
      p.src = photoUrl(prevPhoto.photo);
    }
  }, [safeIdx, photos, total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        onChangeIdx((safeIdx + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIdx((safeIdx - 1 + total) % total);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [safeIdx, total, onChangeIdx]);

  return (
    <div className="modal-backdrop lightbox-backdrop" onClick={onClose}>
      <div
        className="lightbox-shell"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Trip photo gallery"
      >
        <div className="lightbox-top">
          <div className="lightbox-meta-head">
            <span className="lightbox-count tabular">
              {String(safeIdx + 1).padStart(2, '0')} / {total}
            </span>
            <span className="lightbox-sep" aria-hidden="true">
              ·
            </span>
            <strong className="lightbox-city">{photo.cityName}</strong>
            <span className="lightbox-day tabular">{photo.day}</span>
          </div>
          <div className="lightbox-top-actions">
            <button
              type="button"
              className="nav-action-btn"
              onClick={() => onJumpToActivity(photo.slideId, photo.activityIdx)}
            >
              <span>Go to slide</span>
              <ArrowUpRight size={15} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close photo viewer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="lightbox-stage">
          <button
            type="button"
            className="lightbox-nav-btn"
            onClick={() => onChangeIdx((safeIdx - 1 + total) % total)}
            aria-label="Previous photo"
          >
            <ChevronLeft size={24} />
          </button>

          <figure className="lightbox-figure">
            <img
              key={photoSrc}
              src={photoSrc}
              alt={`${photo.cityName}: ${photo.caption}`}
              className="lightbox-main-img"
            />
            <figcaption className="lightbox-caption">
              <strong>{photo.title}</strong>
              <span>
                {photo.caption}
                <PhotoCredit id={photo.photo} />
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="lightbox-nav-btn"
            onClick={() => onChangeIdx((safeIdx + 1) % total)}
            aria-label="Next photo"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="lightbox-strip" role="listbox" aria-label={`All ${total} trip photos`}>
          {photos.map((item, idx) => {
            const selected = idx === safeIdx;
            return (
              <button
                key={item.id}
                ref={selected ? activeThumbRef : null}
                type="button"
                role="option"
                aria-selected={selected}
                className={`lightbox-thumb ${selected ? 'selected' : ''}`}
                onClick={() => onChangeIdx(idx)}
                title={`${item.cityName} · ${item.title}`}
              >
                <img src={thumbUrl(item.photo)} alt={item.title} loading="lazy" decoding="async" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
