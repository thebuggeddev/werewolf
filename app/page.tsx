"use client";

import Image from "next/image";
import { motion } from "framer-motion";

function SwitchMark() {
  return (
    <svg className="switch-mark" viewBox="0 0 82 82" aria-hidden="true">
      <path
        d="M37 13H24C14.8 13 8 20.5 8 31v20c0 10.5 6.8 18 16 18h13V13Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
      />
      <path
        d="M45 13h13c9.2 0 16 7.5 16 18v20c0 10.5-6.8 18-16 18H45V13Z"
        fill="currentColor"
      />
      <circle cx="25" cy="29" r="6.5" fill="currentColor" />
      <circle cx="58" cy="41" r="6.5" fill="#06060B" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="16" cy="16" r="10" fill="currentColor" opacity="0.64" />
      <path
        d="m24 24 6 6"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M9 13h22M9 27h22" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <circle cx="24" cy="13" r="5" fill="currentColor" />
      <circle cx="16" cy="27" r="5" fill="currentColor" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="currentColor" />
      <path
        d="M20 11v18M11 20h18"
        stroke="#17210C"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CoinIcon() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="18" fill="#F5B335" />
      <circle cx="22" cy="22" r="13" fill="#E79023" opacity="0.72" />
      <circle cx="22" cy="22" r="9" fill="#F8C24C" />
      <path d="M22 12v20M17 14v16M27 14v16" stroke="#C36E1B" strokeWidth="2.2" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="page-shell">
      <section className="stage" aria-label="Werewolf game library">
        <div className="noise" />
        <div className="grid-line v sidebar-line" />
        <div className="grid-line v right-line" />
        <div className="grid-line v cards-right-line" />
        <div className="grid-line h hero-separator" />
        <div className="grid-line h mid-separator" />
        <div className="grid-line h left-cross-a" />
        <div className="grid-line h left-cross-b" />
        <div className="grid-line v left-guide" />

        <aside className="sidebar">
          <SwitchMark />
        </aside>

        <motion.div className="profile" whileHover={{ y: -3, scale: 1.04 }} transition={{ duration: 0.28 }}>
          <Image
            src="/assets/reference/profile-avatar-reference.png"
            alt="Player avatar"
            width={97}
            height={96}
            priority
          />
        </motion.div>

        <h1>WEREWOLF</h1>

        <p className="support-copy">
          BE SURE TO TRY OUR SELECTION OF GAMES,
          <br />
          WE HAVE CAREFULLY CHOSEN THEM.
        </p>

        <div className="toolbar">
          <motion.div className="currency" whileHover={{ y: -3 }} transition={{ duration: 0.25 }}>
            <span className="coin">
              <CoinIcon />
            </span>
            <span>28.105.820</span>
            <button aria-label="Add coins">
              <PlusIcon />
            </button>
          </motion.div>

          <motion.label className="search" whileFocus={{ scale: 1.01 }}>
            <span className="search-icon">
              <SearchIcon />
            </span>
            <input aria-label="Search games" placeholder="Search Games..." />
            <span className="filter-icon">
              <FilterIcon />
            </span>
          </motion.label>
        </div>

        <motion.div
          className="card-stack-reference"
          initial={{ y: 10, opacity: 0.96 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Image
            src="/assets/reference/card-stack-reference.png"
            alt="Werewolf role cards: Body Guard, Villager, Seer, Old Man, Hunter"
            width={1950}
            height={691}
            priority
          />
          <button className="hotspot bodyguard" aria-label="Body Guard card" />
          <button className="hotspot villager" aria-label="Villager card" />
          <button className="hotspot seer" aria-label="Seer card" />
          <button className="hotspot oldman" aria-label="Old Man card" />
          <button className="hotspot hunter" aria-label="Hunter card" />
        </motion.div>
      </section>
    </main>
  );
}
