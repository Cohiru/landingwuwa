"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-b from-black to-black/2 py-12">
    
      <div className="absolute top-2 left-11">
        <Image
          src="/enwuwa/enwuwa.png"
          alt="logo wuwa"
          width="142"
          height="5"
        />
      </div>

    
      <div className="absolute top-4 right-26">
        <Link
          href="https://engagements.appsflyer.com/v1.0/c2s/click/app/nativepc/com.kurogame.pc.wutheringwaves?af_js_web=true&af_ss_ver=2_7_1&af_media_source=pc_googleadwords_int&af_campaign=search&af_campaign_id=search&af_r=https%3A%2F%2Fmirrors-package-mc.aki-game.net%2Fclient%2Fdownload%2Fpclauncher_ucValwzcms5hdgbHaflgz6qm%2FWutheringWaves_official_setup_gcl91_CjwKCAjwlt7GBhAvEiwAKal0cuMSZ1ACT-YAXNb7XsBFSNq_h6_xVlO5yRaQbt0mXptNKYrYCNi5GhoCIRsQAvD_BwE.exe"
          target="_blank"
        >
          <Image
            src="/enwuwa/endownloadnow.png"
            alt="Download"
            width="158"
            height="40"
            className="cursor-pointer hover:opacity-80 transition"
          />
        </Link>
      </div>

      <div className="absolute top-4 right-15">
        <button onClick={() => setOpen(!open)}>
          <Image
            src="/wuwa/lang4.png"
            alt="language"
            width="29"
            height="20"
            className="cursor-pointer"
          />
        </button>
      </div>

      {open && (
        <div className="text-center fixed top-16 right-0 bg-gradient-to-t from-black/80 to-gray-700/80 text-white rounded-lg shadow-lg flex flex-col w-30 py-2 space-y-2 z-50">
          <Link href="/" className="px-4 py-2 hover:bg-white/10">
            English
          </Link>
          <Link href="/china" className="px-4 py-2 hover:bg-white/10">
            繁體中文
          </Link>
          <Link href="/japan" className="px-4 py-2 hover:bg-white/10">
            日本語
          </Link>
          <Link href="/korea" className="px-4 py-2 hover:bg-white/10">
            한국어
          </Link>
        </div>
      )}
    </nav>
  );
}
