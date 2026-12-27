"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { KEEPSAKE_PRICES, formatEtb } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import type { VideoTheme } from "@/lib/types";

const THEMES: { id: VideoTheme; label: string; note: string }[] = [
  { id: "confetti", label: "Confetti reveal", note: "A bright opening for birthdays." },
  { id: "candlelight", label: "Candlelight", note: "Soft and quiet, like a wish." },
  { id: "gold", label: "Gold ribbon", note: "A dressed-up unwrap moment." },
  { id: "lovenote", label: "Love note", note: "A handwritten film for someone dear." },
];

export function VideoStudio() {
  const { addKeepsake, activeBox } = useStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [recording, setRecording] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [demo, setDemo] = useState(false);
  const [recipient, setRecipient] = useState(activeBox.recipient);
  const [teaser, setTeaser] = useState("A little film, just for you.");
  const [theme, setTheme] = useState<VideoTheme>("lovenote");
  const [telegramHandle, setTelegramHandle] = useState("");
  const [revealAt, setRevealAt] = useState("");
  const [qrCard, setQrCard] = useState(true);
  const [telegramDelivery, setTelegramDelivery] = useState(false);
  const [qr, setQr] = useState("");
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");
  const themeMeta = THEMES.find((entry) => entry.id === theme) ?? THEMES[3];

  useEffect(() => {
    if (!qrCard) {
      setQr("");
      return;
    }
    const payload = `https://enkugifts.example/reveal/${encodeURIComponent(recipient || "gift")}`;
    QRCode.toDataURL(payload, { margin: 1, color: { dark: "#5A1832", light: "#FFF7FA" } })
      .then(setQr)
      .catch(() => setQr(""));
  }, [qrCard, recipient]);

  async function startCamera() {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch {
      setError("Camera access was blocked. Use the instant demo film instead.");
    }
  }

  function startRecording() {
    const stream = videoRef.current?.srcObject;
    if (!(stream instanceof MediaStream)) {
      setError("Start the camera first, or use the demo film.");
      return;
    }
    chunksRef.current = [];
    const recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (event) => {
      if (event.data.size) chunksRef.current.push(event.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      setVideoUrl(URL.createObjectURL(blob));
      setDemo(false);
    };
    recorder.start();
    recorderRef.current = recorder;
    setRecording(true);
  }

  function stopRecording() {
    recorderRef.current?.stop();
    setRecording(false);
  }

  function useDemo() {
    setDemo(true);
    setVideoUrl("/images/demo/portrait-1.jpg");
    setError("");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4 border border-[#f0d5de] bg-blush p-5">
        <p className="text-xs text-deep-rose">Recorded keepsake</p>
        <h3 className="font-display text-3xl text-berry">Video gift studio</h3>
        <div className="overflow-hidden border border-[#f0d5de] bg-white">
          {demo ? (
            <div className="relative">
              <img src="/images/demo/portrait-1.jpg" alt="Demo reveal still" className="h-72 w-full object-cover" />
              <p className="absolute bottom-3 left-3 bg-berry px-3 py-1 text-sm text-white">Demo film ready</p>
            </div>
          ) : (
            <video ref={videoRef} className="h-72 w-full bg-ink object-cover" muted playsInline />
          )}
        </div>
        {videoUrl && !demo ? <video src={videoUrl} controls className="w-full border border-[#f0d5de]" /> : null}
        <div className="flex flex-wrap gap-2">
          <button type="button" className="rounded-full border border-berry px-4 py-2 text-sm text-berry" onClick={startCamera}>
            Open camera
          </button>
          <button type="button" className="rounded-full bg-rose px-4 py-2 text-sm text-white" onClick={recording ? stopRecording : startRecording}>
            {recording ? "Stop recording" : "Record a note"}
          </button>
          <button type="button" className="rounded-full bg-berry px-4 py-2 text-sm text-white" onClick={useDemo}>
            Use instant demo film
          </button>
        </div>
        {error ? <p className="text-sm text-berry">{error}</p> : null}

        {qr ? (
          <article className="overflow-hidden border border-[#f0d5de] bg-white">
            <div className="bg-pink px-4 py-3 text-berry">
              <p className="text-xs">QR keepsake card</p>
              <p className="font-display text-2xl">{themeMeta.label}</p>
            </div>
            <div className="flex items-center gap-4 p-4">
              <img src={qr} alt="QR keepsake card preview" className="h-28 w-28 bg-blush p-2" />
              <div>
                <p className="font-display text-2xl text-berry">Scan to reveal</p>
                <p className="mt-1 text-sm">{teaser}</p>
                <p className="mt-2 text-sm text-deep-rose">For {recipient || "someone dear"}</p>
                {telegramDelivery ? (
                  <p className="mt-2 text-sm">
                    Telegram {telegramHandle || "handle pending"}
                    {revealAt ? ` · ${revealAt.replace("T", " ")}` : ""}
                  </p>
                ) : null}
              </div>
            </div>
          </article>
        ) : null}
      </div>

      <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
        <label className="block text-sm">
          Recipient
          <input className="mt-1 w-full border border-[#f0d5de] px-3 py-2" value={recipient} onChange={(e) => setRecipient(e.target.value)} />
        </label>
        <label className="block text-sm">
          Teaser line
          <input className="mt-1 w-full border border-[#f0d5de] px-3 py-2" value={teaser} onChange={(e) => setTeaser(e.target.value)} />
        </label>
        <div className="grid gap-2 sm:grid-cols-2">
          {THEMES.map((entry) => (
            <button
              key={entry.id}
              type="button"
              className={`border px-3 py-3 text-left ${theme === entry.id ? "border-berry bg-blush" : "border-[#f0d5de] bg-white"}`}
              onClick={() => setTheme(entry.id)}
            >
              <span className="block text-sm font-medium text-berry">{entry.label}</span>
              <span className="text-sm text-ink/70">{entry.note}</span>
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={qrCard} onChange={(e) => setQrCard(e.target.checked)} />
          Print a QR keepsake card and tuck it into the box
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={telegramDelivery} onChange={(e) => setTelegramDelivery(e.target.checked)} />
          Schedule Telegram delivery
        </label>
        {telegramDelivery ? (
          <div className="grid gap-3 border border-[#f0d5de] bg-blush p-4 sm:grid-cols-2">
            <label className="text-sm">
              Telegram handle
              <input
                className="mt-1 w-full border border-[#f0d5de] bg-white px-3 py-2"
                placeholder="@telegram"
                value={telegramHandle}
                onChange={(e) => setTelegramHandle(e.target.value)}
              />
            </label>
            <label className="text-sm">
              Reveal time
              <input
                className="mt-1 w-full border border-[#f0d5de] bg-white px-3 py-2"
                type="datetime-local"
                value={revealAt}
                onChange={(e) => setRevealAt(e.target.value)}
              />
            </label>
          </div>
        ) : null}
        <button
          type="button"
          className="rounded-full bg-berry px-4 py-2 text-sm text-white"
          onClick={() => {
            if (!videoUrl && !demo) {
              setError("Record a note or use the demo film first.");
              return;
            }
            addKeepsake({
              id: `video-${Date.now()}`,
              kind: "video",
              price: KEEPSAKE_PRICES.video,
              recipient,
              teaser,
              theme,
              videoUrl: videoUrl || "/images/demo/portrait-1.jpg",
              demo,
              telegramHandle,
              revealAt,
              qrCard,
              telegramDelivery,
            });
            setAdded(true);
          }}
        >
          Add video gift to {activeBox.recipient}&apos;s box · {formatEtb(KEEPSAKE_PRICES.video)}
        </button>
        {added ? <p className="text-sm text-berry">The QR card will be printed and tucked into the box.</p> : null}
      </form>
    </div>
  );
}
