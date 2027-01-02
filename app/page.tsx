"use client";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { AddStationForm } from "@/components/AddStation";
import { useState } from "react";
import { TafsirContinue } from "@/components/TafsirContinue";
import { ArtistContinue } from "@/components/artist/ArtistContinue";
import { KhilafaContinue } from "@/components/KhilafaContinue";
import { OctoberContinue } from "@/components/OctoberContinue";
import { SERIALS } from "@/lib/serials";
import { QAL } from "@/lib/qal";
import { GHINAA } from "@/lib/ghinaa";
import { ZAKIREEN } from "@/lib/zakireen";
import { KELMETEEN } from "@/lib/kelmeteen";
import { ELMIMAN } from "@/lib/elmiman";
import { ANDALUS } from "@/lib/andalus";
import { IBTIHALAT } from "@/lib/ibtihalat";
import { RELIGIOUS } from "@/lib/religious";
import { MINSHAWI1967 } from "@/lib/minshawi1967";
import { HUSARY_KHATMA } from "@/lib/husarykhatma";
import { BANNA_KHATMA } from "@/lib/bannakhatma";
import { ARABIC } from "@/lib/arabic";
import { OLO } from "@/lib/ololazm";
import { THAQAFI } from "@/lib/thaqafi";
import { continueOctober, FATTAH, MAKTABA, QUTUF, JAHIN, LAUGH, octoberStore, SHAHED, TASGEELAT, WATANIYAT, ZEKRAYAT } from "@/lib/october";
import { CollectionContinue } from "@/components/collection/CollectionContinue";
import { ASSAL_EISSA_SERIES, GHINAA_YT_SERIES, KELMETEEN_YT_SERIES, RELIGIOUS_YT_SERIES, RELIGIOUS_TATR_SERIES, PLAYS_YT_SERIES, AUTOGRAPH_SERIES, RADIO_CLASSICS_SERIES, ARABIC_YT_SERIES, IMAM_CAMERA_SERIES, SERIALS_YT_SERIES, SHAHED_YT_SERIES, useK } from "@/lib/khilafa";
import { useRouter } from "next/navigation";
import { CLIENTS } from "@/lib/umm/client";
import { continueLast, getManifest, useManifest } from "@/lib/tafsir/client";
import { useProgress } from "@/lib/tafsir/progress";
import { CoreButton, StationRow } from "@/components/Stations";
import { LISTED } from "@/lib/catalog";
import { CoreEditor } from "@/components/CoreEditor";
import { player, useController, usePlayer } from "@/lib/player/controller";
import { useAppState } from "@/lib/store";
import { displayName, viewOf } from "@/lib/stations";
import { fmtDate } from "@/lib/i18n";
import { useLang, useMounted, useT } from "@/lib/ui";

export default function Home() {
  const t = useT();
  const lang = useLang();
  const mounted = useMounted();
  const pinned = useAppState((s) => s.pinned);
  const favorites = useAppState((s) => s.favorites);
  const recent = useAppState((s) => s.recent);
  const lastId = useAppState((s) => s.settings.lastStationId);
  const nick = useAppState((s) => s.nicknames);
  const snap = usePlayer();
  const [adding, setAdding] = useState(false);
  const [editCore, setEditCore] = useState(false);
  const core = useAppState((s) => s.core);
  const ctl = useController();
  const tafsirLast = useProgress((p) => p.last);
  const ummLast = CLIENTS.umm.store.use((p) => p.last);
  const halimLast = CLIENTS.halim.store.use((p) => p.last);
  const fairuzLast = CLIENTS.fairuz.store.use((p) => p.last);
  const refaatLast = CLIENTS.refaat.store.use((p) => p.last);
  const behtimiLast = CLIENTS.behtimi.store.use((p) => p.last);
  const ismailLast = CLIENTS.ismail.store.use((p) => p.last);
  const minshawiLast = CLIENTS.minshawi.store.use((p) => p.last);
  const basitLast = CLIENTS.basit.store.use((p) => p.last);
  const husaryLast = CLIENTS.husary.store.use((p) => p.last);
  const shoaishaLast = CLIENTS.shoaisha.store.use((p) => p.last);
  const khilafaLast = useK().last;
  const assalLast = ASSAL_EISSA_SERIES.useK().last;
  const shahedYtLast = SHAHED_YT_SERIES.useK().last;
  const serialsYtLast = SERIALS_YT_SERIES.useK().last;
  const ghinaaYtLast = GHINAA_YT_SERIES.useK().last;
  const kelmeteenYtLast = KELMETEEN_YT_SERIES.useK().last;
  const religiousYtLast = RELIGIOUS_YT_SERIES.useK().last;
  const religiousTatrLast = RELIGIOUS_TATR_SERIES.useK().last;
  const playsYtLast = PLAYS_YT_SERIES.useK().last;
  const autographLast = AUTOGRAPH_SERIES.useK().last;
  const radioClassicsLast = RADIO_CLASSICS_SERIES.useK().last;
  const octoberLast = octoberStore.use((p) => p.last);
  const wataniyatLast = WATANIYAT.store.use((p) => p.last);
  const laughLast = LAUGH.store.use((p) => p.last);
  const zekrayatLast = ZEKRAYAT.store.use((p) => p.last);
  const shahedLast = SHAHED.store.use((p) => p.last);
  const jahinLast = JAHIN.store.use((p) => p.last);
  const tasgeelatLast = TASGEELAT.store.use((p) => p.last);
  const fattahLast = FATTAH.store.use((p) => p.last);
  const maktabaLast = MAKTABA.store.use((p) => p.last);
  const qutufLast = QUTUF.store.use((p) => p.last);
  const serialsLast = SERIALS.store.use((p) => p.last);
  const qalLast = QAL.store.use((p) => p.last);
  const ghinaaLast = GHINAA.store.use((p) => p.last);
  const zakireenLast = ZAKIREEN.store.use((p) => p.last);
  const kelmeteenLast = KELMETEEN.store.use((p) => p.last);
  const elmimanLast = ELMIMAN.store.use((p) => p.last);
  const andalusLast = ANDALUS.store.use((p) => p.last);
  const ibtihalatLast = IBTIHALAT.store.use((p) => p.last);
  const religiousLast = RELIGIOUS.store.use((p) => p.last);
  const minshawi1967Last = MINSHAWI1967.store.use((p) => p.last);
  const husaryKhatmaLast = HUSARY_KHATMA.store.use((p) => p.last);
  const bannaKhatmaLast = BANNA_KHATMA.store.use((p) => p.last);
  const arabicLast = ARABIC.store.use((p) => p.last);
  const oloLast = OLO.store.use((p) => p.last);
  const thaqafiLast = THAQAFI.store.use((p) => p.last);
  const arabicYtLast = ARABIC_YT_SERIES.useK().last;
  const imamCamLast = IMAM_CAMERA_SERIES.useK().last;
  const router = useRouter();
  CLIENTS.umm.useLibrary(); // warm the singer libraries so "continue" works in one tap
  CLIENTS.halim.useLibrary();
  CLIENTS.fairuz.useLibrary();
  CLIENTS.refaat.useLibrary();
  CLIENTS.behtimi.useLibrary();
  // The most recent recorded listening across Tafsir and the singer sections.
  const latest = (
    [
      ["tafsir", tafsirLast?.at ?? 0],
      ["umm", ummLast?.at ?? 0],
      ["halim", halimLast?.at ?? 0],
      ["fairuz", fairuzLast?.at ?? 0],
      ["refaat", refaatLast?.at ?? 0],
      ["behtimi", behtimiLast?.at ?? 0],
      ["ismail", ismailLast?.at ?? 0],
      ["minshawi", minshawiLast?.at ?? 0],
      ["basit", basitLast?.at ?? 0],
      ["husary", husaryLast?.at ?? 0],
      ["shoaisha", shoaishaLast?.at ?? 0],
      ["khilafa", khilafaLast?.at ?? 0],
      ["assal", assalLast?.at ?? 0],
      ["shahedyt", shahedYtLast?.at ?? 0],
      ["serialsyt", serialsYtLast?.at ?? 0],
      ["ghinaayt", ghinaaYtLast?.at ?? 0],
      ["kelmeteenyt", kelmeteenYtLast?.at ?? 0],
      ["religiousyt", religiousYtLast?.at ?? 0],
      ["religioustatr", religiousTatrLast?.at ?? 0],
      ["playsyt", playsYtLast?.at ?? 0],
      ["autograph", autographLast?.at ?? 0],
      ["radioclassics", radioClassicsLast?.at ?? 0],
      ["october", octoberLast?.at ?? 0],
      ["wataniyat", wataniyatLast?.at ?? 0],
      ["laugh", laughLast?.at ?? 0],
      ["zekrayat", zekrayatLast?.at ?? 0],
      ["shahed", shahedLast?.at ?? 0],
      ["jahin", jahinLast?.at ?? 0],
      ["tasgeelat", tasgeelatLast?.at ?? 0],
      ["fattah", fattahLast?.at ?? 0],
      ["maktaba", maktabaLast?.at ?? 0],
      ["qutuf", qutufLast?.at ?? 0],
      ["serials", serialsLast?.at ?? 0],
      ["qal", qalLast?.at ?? 0],
      ["ghinaa", ghinaaLast?.at ?? 0],
      ["zakireen", zakireenLast?.at ?? 0],
      ["kelmeteen", kelmeteenLast?.at ?? 0],
      ["elmiman", elmimanLast?.at ?? 0],
      ["andalus", andalusLast?.at ?? 0],
      ["ibtihalat", ibtihalatLast?.at ?? 0],
      ["religious", religiousLast?.at ?? 0],
      ["minshawi1967", minshawi1967Last?.at ?? 0],
      ["husarykhatma", husaryKhatmaLast?.at ?? 0],
      ["bannakhatma", bannaKhatmaLast?.at ?? 0],
      ["arabic", arabicLast?.at ?? 0],
      ["olo", oloLast?.at ?? 0],
      ["thaqafi", thaqafiLast?.at ?? 0],
      ["arabicyt", arabicYtLast?.at ?? 0],
      ["imamcamera", imamCamLast?.at ?? 0],
    ] as const
  )
    .filter(([, at]) => at > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([k]) => k);
  useManifest(); // warm the Tafsir index so "continue" works in one tap

  const otherPinned = pinned.filter((id) => !core.includes(id));
  const lastView = lastId ? viewOf(lastId) : null;
  const showResume = mounted && lastView && !snap.station && !ctl.pendingId;

  return (
    <div className="page home">
      <section className="hero">
        <div className="dial" aria-hidden>
          <span className="dial-needle" />
        </div>
        <h1 className="greeting">{t.greeting}</h1>
        <p className="muted">{mounted ? fmtDate(Date.now()) : " "}</p>
      </section>

      <nav className="dash" aria-label={lang === "ar" ? "الأقسام الرئيسية" : "Main sections"}>
        <a href="#eg-h" className="dash-btn">
          <span className="dash-ico" aria-hidden>📻</span>
          <span>{lang === "ar" ? "المحطات المصرية" : "Egyptian radio"}</span>
        </a>
        <Link href="/tafsir" className="dash-btn is-tafsir">
          <span className="dash-ico" aria-hidden>📖</span>
          <span>{lang === "ar" ? "تفسير الشيخ الشعراوي" : "Al-Sha'rawi Tafsir"}</span>
        </Link>
        <Link href="/umm" className="dash-btn is-umm">
          <span className="dash-ico" aria-hidden>🎵</span>
          <span>{lang === "ar" ? "أم كلثوم" : "Umm Kulthum"}</span>
        </Link>
        <Link href="/halim" className="dash-btn is-halim">
          <span className="dash-ico" aria-hidden>🎙️</span>
          <span>{lang === "ar" ? "عبد الحليم حافظ" : "Abdel Halim"}</span>
        </Link>
        <Link href="/refaat" className="dash-btn is-refaat">
          <span className="dash-ico" aria-hidden>🕌</span>
          <span>{lang === "ar" ? "الشيخ محمد رفعت" : "Sheikh Refaat"}</span>
        </Link>
        <Link href="/qurra" className="dash-btn is-qurra">
          <span className="dash-ico" aria-hidden>🕋</span>
          <span>{lang === "ar" ? "كبار القرّاء" : "Great reciters"}</span>
        </Link>
        <Link href="/hifz" className="dash-btn is-hifz">
          <span className="dash-ico" aria-hidden>🔁</span>
          <span>{lang === "ar" ? "تكرار الآيات للحفظ" : "Memorise ayat"}</span>
        </Link>
        <Link href="/radio-classics" className="dash-btn is-thaqafi">
          <span className="dash-ico" aria-hidden>📻</span>
          <span>{lang === "ar" ? "برامج الإذاعة زمان" : "Classic radio shows"}</span>
        </Link>
        <Link href="/autograph" className="dash-btn is-thaqafi">
          <span className="dash-ico" aria-hidden>✍️</span>
          <span>{lang === "ar" ? "أوتوجراف – برامج طارق حبيب" : "Autograph – Tarek Habib"}</span>
        </Link>
        <Link href="/thaqafi-plays" className="dash-btn is-thaqafi">
          <span className="dash-ico" aria-hidden>🎭</span>
          <span>{lang === "ar" ? "مسرحيات البرنامج الثاني" : "Cultural Programme plays"}</span>
        </Link>
        <Link href="/olo-alazm" className="dash-btn is-olo">
          <span className="dash-ico" aria-hidden>🌙</span>
          <span>{lang === "ar" ? "أولو العزم" : "Olu Al-Azm"}</span>
        </Link>
        <Link href="/hidden-camera" className="dash-btn is-imamcamera">
          <span className="dash-ico" aria-hidden>🎥</span>
          <span>{lang === "ar" ? "الكاميرا الخفية" : "Hidden camera"}</span>
        </Link>
        <Link href="/arabic" className="dash-btn is-arabic">
          <span className="dash-ico" aria-hidden>📚</span>
          <span>{lang === "ar" ? "اللغة العربية" : "Arabic language"}</span>
        </Link>
        <Link href="/banna-khatma" className="dash-btn is-bannakhatma">
          <span className="dash-ico" aria-hidden>📖</span>
          <span>{lang === "ar" ? "مرتل البنا" : "El-Banna murattal"}</span>
        </Link>
        <Link href="/husary-khatma" className="dash-btn is-husarykhatma">
          <span className="dash-ico" aria-hidden>📖</span>
          <span>{lang === "ar" ? "ختمات الحصري" : "Husary khatmas"}</span>
        </Link>
        <Link href="/minshawi-1967" className="dash-btn is-minshawi1967">
          <span className="dash-ico" aria-hidden>📖</span>
          <span>{lang === "ar" ? "مرتل المنشاوي الجديد" : "Minshawi 1967"}</span>
        </Link>
        <Link href="/religious-tatr" className="dash-btn is-religious">
          <span className="dash-ico" aria-hidden>🎬</span>
          <span>{lang === "ar" ? "تترات المسلسلات الدينية" : "Religious serial themes"}</span>
        </Link>
        <Link href="/religious-songs" className="dash-btn is-religious">
          <span className="dash-ico" aria-hidden>🕌</span>
          <span>{lang === "ar" ? "الأغاني الدينية" : "Religious songs"}</span>
        </Link>
        <Link href="/ibtihalat" className="dash-btn is-ibtihalat">
          <span className="dash-ico" aria-hidden>🤲</span>
          <span>{lang === "ar" ? "الابتهالات" : "Ibtihalat"}</span>
        </Link>
        <Link href="/behtimi" className="dash-btn is-behtimi">
          <span className="dash-ico" aria-hidden>📖</span>
          <span>{lang === "ar" ? "الشيخ البهتيمي" : "Sheikh El-Behtimi"}</span>
        </Link>
        <Link href="/fairuz" className="dash-btn is-fairuz">
          <span className="dash-ico" aria-hidden>🌙</span>
          <span>{lang === "ar" ? "فيروز" : "Fairuz"}</span>
        </Link>
        <Link href="/serials" className="dash-btn is-serials">
          <span className="dash-ico" aria-hidden>🎭</span>
          <span>{lang === "ar" ? "المسلسلات الإذاعية" : "Radio serials"}</span>
        </Link>
        <Link href="/andalus" className="dash-btn is-andalus">
          <span className="dash-ico" aria-hidden>🕌</span>
          <span>{lang === "ar" ? "الأندلس – السرجاني" : "Al-Andalus"}</span>
        </Link>
        <Link href="/elm-iman" className="dash-btn is-elmiman">
          <span className="dash-ico" aria-hidden>🔭</span>
          <span>{lang === "ar" ? "العلم والإيمان" : "Science & Faith"}</span>
        </Link>
        <Link href="/kelmeteen" className="dash-btn is-kelmeteen">
          <span className="dash-ico" aria-hidden>🎙</span>
          <span>{lang === "ar" ? "كلمتين وبس" : "Kelmeteen W Bass"}</span>
        </Link>
        <Link href="/zakireen" className="dash-btn is-zakireen">
          <span className="dash-ico" aria-hidden>📿</span>
          <span>{lang === "ar" ? "مع الذاكرين" : "Al-Zakireen"}</span>
        </Link>
        <Link href="/ghinaa" className="dash-btn is-ghinaa">
          <span className="dash-ico" aria-hidden>🎶</span>
          <span>{lang === "ar" ? "البرامج الغنائية" : "Song programmes"}</span>
        </Link>
        <Link href="/qal" className="dash-btn is-qal">
          <span className="dash-ico" aria-hidden>🦉</span>
          <span>{lang === "ar" ? "قال الفيلسوف" : "Qal El-Faylasouf"}</span>
        </Link>
        <Link href="/qutuf" className="dash-btn is-qutuf">
          <span className="dash-ico" aria-hidden>🌿</span>
          <span>{lang === "ar" ? "قطوف الأدب" : "Qutuf Al-Adab"}</span>
        </Link>
        <Link href="/maktaba" className="dash-btn is-maktaba">
          <span className="dash-ico" aria-hidden>📚</span>
          <span>{lang === "ar" ? "مكتبة فلان" : "Library visits"}</span>
        </Link>
        <Link href="/fattah" className="dash-btn is-fattah">
          <span className="dash-ico" aria-hidden>🪶</span>
          <span>{lang === "ar" ? "عبد الفتاح مصطفى" : "Abdel Fattah Mostafa"}</span>
        </Link>
        <Link href="/tasgeelat" className="dash-btn is-tasgeelat">
          <span className="dash-ico" aria-hidden>📼</span>
          <span>{lang === "ar" ? "تسجيلات من زمن فات" : "Old recordings"}</span>
        </Link>
        <Link href="/jahin" className="dash-btn is-jahin">
          <span className="dash-ico" aria-hidden>✍️</span>
          <span>{lang === "ar" ? "صلاح جاهين" : "Salah Jahin"}</span>
        </Link>
        <Link href="/shahed" className="dash-btn is-shahed">
          <span className="dash-ico" aria-hidden>📻</span>
          <span>{lang === "ar" ? "شاهد على العصر" : "Witness of the era"}</span>
        </Link>
        <Link href="/zekrayat" className="dash-btn is-zekrayat">
          <span className="dash-ico" aria-hidden>🎙️</span>
          <span>{lang === "ar" ? "حديث الذكريات" : "Memories talk"}</span>
        </Link>
        <Link href="/laugh" className="dash-btn is-laugh">
          <span className="dash-ico" aria-hidden>😄</span>
          <span>{lang === "ar" ? "ساعة لقلبك" : "Saa Le Albak"}</span>
        </Link>
        <Link href="/wataniyat" className="dash-btn is-wataniyat">
          <span className="dash-ico" aria-hidden>🎖️</span>
          <span>{lang === "ar" ? "وطنيات" : "Patriotic"}</span>
        </Link>
        <Link href="/october" className="dash-btn is-october">
          <span className="dash-ico" aria-hidden>🇪🇬</span>
          <span>{lang === "ar" ? "أغاني نصر أكتوبر" : "October songs"}</span>
        </Link>
        <Link href="/assal" className="dash-btn is-khilafa">
          <span className="dash-ico" aria-hidden>⚔️</span>
          <span>{lang === "ar" ? "العسال مع إبراهيم عيسى" : "El-Assal & Eissa"}</span>
        </Link>
        <Link href="/khilafa" className="dash-btn is-khilafa">
          <span className="dash-ico" aria-hidden>📜</span>
          <span>{lang === "ar" ? "الخلافة الإسلامية" : "Islamic Caliphate"}</span>
        </Link>
        <Link href="/favorites" className="dash-btn">
          <span className="dash-ico" aria-hidden>❤️</span>
          <span>{lang === "ar" ? "المفضلة" : "Favorites"}</span>
        </Link>
        <button
          className="dash-btn dash-wide"
          disabled={!mounted || (!latest.length && !lastView)}
          onClick={() => {
            // Most recent of Tafsir / Umm Kulthum / Abdel Halim, then the last radio station.
            for (const k of latest) {
              if (k === "thaqafi") {
                if (THAQAFI.continueLast()) return;
                continue;
              }
              if (k === "olo") {
                if (OLO.continueLast()) return;
                continue;
              }
              if (k === "arabic") {
                if (ARABIC.continueLast()) return;
                continue;
              }
              if (k === "imamcamera") {
                router.push("/hidden-camera?resume=1");
                return;
              }
              if (k === "arabicyt") {
                router.push("/arabic-yt?resume=1");
                return;
              }
              if (k === "bannakhatma") {
                if (BANNA_KHATMA.continueLast()) return;
                continue;
              }
              if (k === "husarykhatma") {
                if (HUSARY_KHATMA.continueLast()) return;
                continue;
              }
              if (k === "minshawi1967") {
                if (MINSHAWI1967.continueLast()) return;
                continue;
              }
              if (k === "religious") {
                if (RELIGIOUS.continueLast()) return;
                continue;
              }
              if (k === "ibtihalat") {
                if (IBTIHALAT.continueLast()) return;
                continue;
              }
              if (k === "andalus") {
                if (ANDALUS.continueLast()) return;
                continue;
              }
              if (k === "elmiman") {
                if (ELMIMAN.continueLast()) return;
                continue;
              }
              if (k === "kelmeteen") {
                if (KELMETEEN.continueLast()) return;
                continue;
              }
              if (k === "zakireen") {
                if (ZAKIREEN.continueLast()) return;
                continue;
              }
              if (k === "ghinaa") {
                if (GHINAA.continueLast()) return;
                continue;
              }
              if (k === "qal") {
                if (QAL.continueLast()) return;
                continue;
              }
              if (k === "serials") {
                if (SERIALS.continueLast()) return;
                continue;
              }
              if (k === "qutuf") {
                if (QUTUF.continueLast()) return;
                continue;
              }
              if (k === "maktaba") {
                if (MAKTABA.continueLast()) return;
                continue;
              }
              if (k === "fattah") {
                if (FATTAH.continueLast()) return;
                continue;
              }
              if (k === "tasgeelat") {
                if (TASGEELAT.continueLast()) return;
                continue;
              }
              if (k === "jahin") {
                if (JAHIN.continueLast()) return;
                continue;
              }
              if (k === "shahed") {
                if (SHAHED.continueLast()) return;
                continue;
              }
              if (k === "zekrayat") {
                if (ZEKRAYAT.continueLast()) return;
                continue;
              }
              if (k === "laugh") {
                if (LAUGH.continueLast()) return;
                continue;
              }
              if (k === "wataniyat") {
                if (WATANIYAT.continueLast()) return;
                continue;
              }
              if (k === "october") {
                if (continueOctober()) return;
                continue;
              }
              if (k === "radioclassics") {
                router.push("/radio-classics?resume=1");
                return;
              }
              if (k === "autograph") {
                router.push("/autograph?resume=1");
                return;
              }
              if (k === "playsyt") {
                router.push("/plays-yt?resume=1");
                return;
              }
              if (k === "religioustatr") {
                router.push("/religious-tatr?resume=1");
                return;
              }
              if (k === "religiousyt") {
                router.push("/religious-yt?resume=1");
                return;
              }
              if (k === "kelmeteenyt") {
                router.push("/kelmeteen-yt?resume=1");
                return;
              }
              if (k === "ghinaayt") {
                router.push("/ghinaa-yt?resume=1");
                return;
              }
              if (k === "serialsyt") {
                router.push("/serials-yt?resume=1");
                return;
              }
              if (k === "shahedyt") {
                router.push("/shahed-yt?resume=1");
                return;
              }
              if (k === "assal") {
                router.push("/assal?resume=1");
                return;
              }
              if (k === "khilafa") {
                router.push("/khilafa?resume=1");
                return;
              }
              if (k === "tafsir") {
                const m = getManifest();
                if (m && continueLast(m)) return;
              } else if (CLIENTS[k].continueLast(CLIENTS[k].getLibrary())) return;
            }
            if (lastView) player().playById(lastView.id);
          }}
        >
          <span className="dash-ico" aria-hidden>▶</span>
          <span>{lang === "ar" ? "استكمال الاستماع" : "Continue listening"}</span>
        </button>
      </nav>

      {latest[0] === "wataniyat" || latest[0] === "laugh" || latest[0] === "zekrayat" || latest[0] === "shahed" || latest[0] === "jahin" || latest[0] === "tasgeelat" || latest[0] === "fattah" || latest[0] === "maktaba" || latest[0] === "qutuf" || latest[0] === "serials" || latest[0] === "qal" || latest[0] === "ghinaa" || latest[0] === "zakireen" || latest[0] === "kelmeteen" || latest[0] === "elmiman" || latest[0] === "andalus" || latest[0] === "ibtihalat" || latest[0] === "religious" || latest[0] === "minshawi1967" || latest[0] === "husarykhatma" || latest[0] === "bannakhatma" || latest[0] === "arabic" || latest[0] === "olo" || latest[0] === "thaqafi" ? <CollectionContinue slug={latest[0]} compact /> : latest[0] === "october" ? <OctoberContinue compact /> : latest[0] === "khilafa" ? <KhilafaContinue compact /> : latest[0] === "assal" ? <KhilafaContinue series={ASSAL_EISSA_SERIES} compact /> : latest[0] === "shahedyt" ? <KhilafaContinue series={SHAHED_YT_SERIES} compact /> : latest[0] === "serialsyt" ? <KhilafaContinue series={SERIALS_YT_SERIES} compact /> : latest[0] === "ghinaayt" ? <KhilafaContinue series={GHINAA_YT_SERIES} compact /> : latest[0] === "kelmeteenyt" ? <KhilafaContinue series={KELMETEEN_YT_SERIES} compact /> : latest[0] === "religiousyt" ? <KhilafaContinue series={RELIGIOUS_YT_SERIES} compact /> : latest[0] === "religioustatr" ? <KhilafaContinue series={RELIGIOUS_TATR_SERIES} compact /> : latest[0] === "playsyt" ? <KhilafaContinue series={PLAYS_YT_SERIES} compact /> : latest[0] === "autograph" ? <KhilafaContinue series={AUTOGRAPH_SERIES} compact /> : latest[0] === "radioclassics" ? <KhilafaContinue series={RADIO_CLASSICS_SERIES} compact /> : latest[0] === "arabicyt" ? <KhilafaContinue series={ARABIC_YT_SERIES} compact /> : latest[0] === "imamcamera" ? <KhilafaContinue series={IMAM_CAMERA_SERIES} compact /> : latest[0] && latest[0] !== "tafsir" ? <ArtistContinue slug={latest[0]} compact /> : <TafsirContinue compact />}

      {showResume && lastView && (
        <button className="resume-card" onClick={() => player().playById(lastView.id)}>
          <span>
            <span className="muted small">{t.lastStation}</span>
            <strong>{displayName(lastView, lang, nick)}</strong>
          </span>
          <span className="btn btn-gold btn-sm">
            <Icon name="play" size={16} /> {t.resume}
          </span>
        </button>
      )}

      <section aria-labelledby="core-h">
        <h2 id="core-h" className="section-title">
          {t.core}
          {mounted && (
            <button className={`btn btn-sm ${editCore ? "btn-gold" : ""}`} onClick={() => setEditCore((e) => !e)} aria-expanded={editCore}>
              <Icon name={editCore ? "close" : "edit"} size={14} /> {editCore ? t.doneEdit : t.editCore}
            </button>
          )}
        </h2>
        <div className="core-grid">
          {core.map((id) => (
            <CoreButton key={id} id={id} editing={editCore} />
          ))}
        </div>
        {mounted && core.length === 0 && !editCore && <p className="muted">{t.coreEmpty}</p>}
        {mounted && editCore && <CoreEditor />}
      </section>

      <div className="quick-links">
        <Link href="/focus" className="quick-link">
          <Icon name="quran" /> {t.focus}
        </Link>
        <Link href="/drive" className="quick-link">
          <Icon name="car" /> {t.drive}
        </Link>
        <Link href="/search" className="quick-link">
          <Icon name="search" /> {t.search}
        </Link>
      </div>

      {mounted && otherPinned.length > 0 && (
        <section aria-labelledby="pin-h">
          <h2 id="pin-h" className="section-title">{t.pinned}</h2>
          <ul className="station-list">
            {otherPinned.map((id) => (
              <StationRow key={id} id={id} />
            ))}
          </ul>
        </section>
      )}

      {mounted && (
        <section aria-labelledby="fav-h">
          <h2 id="fav-h" className="section-title">
            {t.favorites}
            <Link href="/favorites" className="link-sm">{lang === "ar" ? "إدارة" : "Manage"}</Link>
          </h2>
          {favorites.length ? (
            <ul className="station-list">
              {favorites.slice(0, 8).map((id) => (
                <StationRow key={id} id={id} />
              ))}
            </ul>
          ) : (
            <p className="muted">{t.empty}</p>
          )}
        </section>
      )}

      <section aria-labelledby="eg-h">
        <h2 id="eg-h" className="section-title">
          {lang === "ar" ? "المحطات المصرية" : "Egyptian stations"}
          <button className="btn btn-sm btn-gold" onClick={() => setAdding((a) => !a)} aria-expanded={adding}>
            <Icon name={adding ? "close" : "plus"} size={14} /> {t.addStation}
          </button>
        </h2>
        {adding && (
          <div className="panel">
            <AddStationForm onDone={() => setAdding(false)} />
          </div>
        )}
        <ul className="station-list">
          {LISTED.filter((c) => !core.includes(c.id))
            .sort((a, b) => Number(b.identity.status === "catalog-verified") - Number(a.identity.status === "catalog-verified"))
            .map((c) => (
              <StationRow key={c.id} id={c.id} />
            ))}
        </ul>
      </section>

      {mounted && recent.length > 0 && (
        <section aria-labelledby="rec-h">
          <h2 id="rec-h" className="section-title">{t.recent}</h2>
          <ul className="station-list">
            {recent.slice(0, 6).map((r) => (
              <StationRow key={r.id} id={r.id} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
