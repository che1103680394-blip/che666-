/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Github, Sparkles, Clock, Copy, Check, ExternalLink, Smile, Heart, Trash2, Plus, RefreshCw } from 'lucide-react';
import { CardData, GuestCard, AvatarConfig } from './types';
import IDCard from './components/IDCard';
import ParadoxCard from './components/ParadoxCard';
import Avatar from './components/Avatar';

export default function App() {
  // 1. Core Profile Card State (default is exactly 陈浩)
  const [profileData, setProfileData] = useState<CardData>({
    name: '陈浩',
    major: '电气工程及其自动化',
    job: 'toB 软件产品经理',
    birthday: '2001.07',
    hometown: '宁夏银川',
    idNo: 'CH-200107-0V0',
    school: 'SHANGHAI JIAOTONG UNIVERSITY',
    officialVibe: 'OFFICIAL VIBE',
    avatar: {
      expression: 'happy',
      jacketColor: '#3B82F6', // Blue Jacket
      bgColor: '#FEF08A', // Yellow canvas background
      hasGlasses: false, // No glasses for clean boy with bangs
      glassesColor: '#000000',
      hairType: 'bangs',
      hairColor: '#1E293B',
      accessory: 'none'
    }
  });

  // 2. Local Guest Registry State (loads from localStorage)
  const [guestList, setGuestList] = useState<GuestCard[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'intro' | 'registry'>('intro');

  // 3. Dynamic Clock State
  const [time, setTime] = useState(new Date());

  // 4. Custom Site "Vibe Mode" accent color adjustment state
  const [siteAccent, setSiteAccent] = useState<'green' | 'blue' | 'purple' | 'yellow'>('green');

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Sync Guest list from LocalStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('ximon_guest_badge_v1');
    if (stored) {
      try {
        setGuestList(JSON.parse(stored));
      } catch (e) {
        console.error('Error loading guest badges', e);
      }
    } else {
      // Default placeholder guests for that collaborative fun feel
      const defaultGuests: GuestCard[] = [
        {
          id: '1',
          name: '摸鱼小助手',
          major: '当代肥宅快乐水研究',
          job: '终身学习者 & 睡懒觉UP主',
          dateCreated: '2026-05-23',
          avatar: {
            expression: 'wink',
            jacketColor: '#60A5FA',
            bgColor: '#FBCFE8',
            hasGlasses: false,
            glassesColor: '#000000',
            hairType: 'short-curly',
            hairColor: '#1E293B',
            accessory: 'headphones'
          }
        },
        {
          id: '2',
          name: '赛博土豆',
          major: '深夜扯皮哲学与修仙',
          job: '无情加班机器 & 吐槽达人',
          dateCreated: '2026-05-23',
          avatar: {
            expression: 'cool',
            jacketColor: '#34D399',
            bgColor: '#C7D2FE',
            hasGlasses: true,
            glassesColor: '#000000',
            hairType: 'beanie',
            hairColor: '#1E293B',
            accessory: 'none'
          }
        }
      ];
      setGuestList(defaultGuests);
      localStorage.setItem('ximon_guest_badge_v1', JSON.stringify(defaultGuests));
    }
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Copy email with nice feedback
  const handleCopyEmail = () => {
    navigator.clipboard.writeText('che1103680394@gmail.com');
    triggerToast('📋 邮箱地址 che1103680394@gmail.com 已成功复制到剪切板！');
  };

  // Save customized card to Guest List in localStorage
  const handleSignGuestbook = () => {
    const isDefault = 
      profileData.name === '西门' && 
      profileData.major === '电气工程及其自动化' && 
      profileData.job === 'toB 软件产品经理';

    if (isDefault) {
      triggerToast('💡 先在右侧卡片中点击 "CUSTOMIZE" 并改成你自己的名字和特质吧！');
      return;
    }

    const newGuest: GuestCard = {
      id: Math.random().toString(36).substring(2, 9),
      name: profileData.name,
      major: profileData.major,
      job: profileData.job,
      avatar: { ...profileData.avatar },
      dateCreated: new Date().toISOString().split('T')[0]
    };

    const updated = [newGuest, ...guestList];
    setGuestList(updated);
    localStorage.setItem('ximon_guest_badge_v1', JSON.stringify(updated));
    triggerToast(`🎉 欢迎你，${profileData.name}！你的定制 ID 卡已保存至下方的嘉宾墙！`);
    setActiveTab('registry');

    // Scroll down to Registry
    const el = document.getElementById('guestbook-anchor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const clearGuestRegistry = () => {
    if (window.confirm('确定要清除你保存的所有自定义卡片吗？')) {
      setGuestList([]);
      localStorage.removeItem('ximon_guest_badge_v1');
      triggerToast('🗑️ 嘉宾墙已清空！');
    }
  };

  // Get Beijing Time (UTC+8) string matching 西门's locale
  const getBeijingTimeStr = () => {
    // Current UTC time + 8 hours offset
    const utc = time.getTime() + time.getTimezoneOffset() * 60000;
    const bjTime = new Date(utc + 3600000 * 8);
    return bjTime.toLocaleTimeString('zh-CN', { hour12: false });
  };

  // Vibe Theme helper
  const getAccentBgClass = () => {
    switch (siteAccent) {
      case 'blue': return 'bg-[#3b82f6]';
      case 'purple': return 'bg-[#a78bfa]';
      case 'yellow': return 'bg-[#eab308]';
      case 'green':
      default:
        return 'bg-[#2563eb]'; // Classic energetic blue from the reference photo
    }
  };

  const getAccentBorderClass = () => {
    switch (siteAccent) {
      case 'blue': return 'border-blue-500';
      case 'purple': return 'border-purple-500';
      case 'yellow': return 'border-yellow-500';
      case 'green':
      default:
        return 'border-indigo-500';
    }
  };

  return (
    <div className="min-h-screen bg-[#ebebeb] flex flex-col justify-between selection:bg-yellow-300 selection:text-black font-sans relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* 1. TOP NAVIGATION / HEADER BAR */}
      <header className="sticky top-0 z-40 w-full bg-[#f3f3f3] border-b-3 border-black p-4 md:py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Logo Brand Sticker */}
          <div className="flex items-center justify-between">
            <motion.div
              className="inline-flex items-center gap-2 bg-black text-white px-3.5 py-1.5 rounded-xl neo-border-sm shadow-[3px_3px_0px_#5cb3ff] cursor-pointer"
              whileHover={{ rotate: [-2, 2, -1, 0], scale: 1.05 }}
              onClick={() => {
                // Reset card to default
                setProfileData({
                  name: '陈浩',
                  major: '电气工程及其自动化',
                  job: 'toB 软件产品经理',
                  birthday: '2001.07',
                  hometown: '宁夏银川',
                  idNo: 'CH-200107-0V0',
                  school: 'SHANGHAI JIAOTONG UNIVERSITY',
                  officialVibe: 'OFFICIAL VIBE',
                  avatar: {
                    expression: 'happy',
                    jacketColor: '#3B82F6',
                    bgColor: '#FEF08A',
                    hasGlasses: false,
                    glassesColor: '#000000',
                    hairType: 'bangs',
                    hairColor: '#1E293B',
                    accessory: 'none'
                  }
                });
                triggerToast('🔄 已重置为「陈浩」的默认个人主页卡片！');
              }}
            >
              <Smile size={18} className="text-yellow-300 animate-spin-slow" />
              <span className="font-display font-extrabold text-[15px] tracking-tight">
                CHENHAO.WORLD
              </span>
            </motion.div>

            {/* Micro Clock and Signal on mobile */}
            <div className="md:hidden flex items-center gap-2 text-xs font-mono font-bold bg-white neo-border px-2.5 py-1 rounded-lg">
              <Clock size={12} className="text-blue-600 animate-pulse" />
              <span>BJ: {getBeijingTimeStr()}</span>
            </div>
          </div>

          {/* Center Dynamic Clock widget & Mood Toggler (Desktop Only) */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-mono font-black bg-white neo-border px-3.5 py-1.5 rounded-xl shadow-sm">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-green-500 animate-ping-slow border border-black" />
              <span>LOCALE: HANGZHOU, ZHEJIANG (UTC+8)</span>
              <span className="text-slate-450 mx-1">|</span>
              <Clock size={13} className="text-blue-500" />
              <span className="font-bold tracking-tight text-black">{getBeijingTimeStr()}</span>
            </div>

            {/* Small Quick Accent-vibe picker */}
            <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-850 p-1.5 rounded-xl text-[10px] text-white/85 font-mono">
              <span className="pl-1 pr-1.5 font-bold">THEME:</span>
              <button onClick={() => setSiteAccent('green')} className={`w-3.5 h-3.5 rounded-full bg-blue-500 cursor-pointer border-2 ${siteAccent === 'green' ? 'border-white' : 'border-transparent'}`} title="Energetic Blue" />
              <button onClick={() => setSiteAccent('blue')} className={`w-3.5 h-3.5 rounded-full bg-[#3b82f6] cursor-pointer border-2 ${siteAccent === 'blue' ? 'border-white' : 'border-transparent'}`} title="Cool Azure" />
              <button onClick={() => setSiteAccent('purple')} className={`w-3.5 h-3.5 rounded-full bg-[#a78bfa] cursor-pointer border-2 ${siteAccent === 'purple' ? 'border-white' : 'border-transparent'}`} title="Pastel Violet" />
              <button onClick={() => setSiteAccent('yellow')} className={`w-3.5 h-3.5 rounded-full bg-[#eab308] cursor-pointer border-2 ${siteAccent === 'yellow' ? 'border-white' : 'border-transparent'}`} title="Golden Amber" />
            </div>
          </div>

          {/* Social Icons Right */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleCopyEmail}
              className="flex-1 md:flex-none cursor-pointer inline-flex items-center justify-center gap-2 bg-white hover:bg-yellow-300 text-black px-3.5 py-1.5 rounded-xl neo-border font-sans font-bold text-xs shadow-sm transition-colors duration-200"
            >
              <Mail size={13} />
              <span className="hidden sm:inline">EMAIL ME</span>
              <span className="sm:hidden">EMAIL</span>
            </button>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer inline-flex items-center justify-center w-8.5 h-8.5 rounded-xl bg-white hover:bg-zinc-100 text-black neo-border shadow-sm"
              title="GitHub Profile"
            >
              <Github size={15} />
            </a>

            <a
              href="https://space.bilibili.com"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer inline-flex items-center justify-center bg-[#f472b6] hover:bg-pink-400 text-white font-mono font-bold text-xs px-3.5 py-1.5 rounded-xl neo-border shadow-sm"
              title="Bilibili Channel"
            >
              BILIBILI
            </a>
          </div>
        </div>
      </header>

      {/* 2. MAIN LAYOUT CONTAINER */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-8 md:py-12 flex flex-col gap-12 md:gap-16">

        {/* Hero Area Grid (Stacked on mobile, 12-columns on desktop) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start" id="hero-grid">
          
          {/* Left Column: Introductions & Story (7 Cols on desktop) */}
          <div className="lg:col-span-7 flex flex-col gap-6 md:gap-8">
            
            {/* Header Titles exactly styled as in reference photo */}
            <div className="flex flex-col gap-2">
              <span className="font-display font-black text-xl md:text-2xl text-slate-800 tracking-tight select-none uppercase">
                Welcome to
              </span>
              <div className="relative w-fit">
                {/* Highlight blue background box matching "陈浩的世界！" */}
                <div className={`absolute -inset-1.5 ${getAccentBgClass()} transform -skew-x-2 neo-border neo-shadow-sm`} />
                <h1 className="relative font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-wide uppercase px-4 py-2 select-all">
                  {profileData.name}的世界！
                </h1>
              </div>
            </div>

            {/* Persona Introduction Paragraph blocks from reference site */}
            <div className="flex flex-col gap-5 text-[15px] sm:text-[16px] text-zinc-950 font-medium leading-relaxed md:pr-4" id="intro-paragraphs">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white neo-border p-4 sm:p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
              >
                {/* Background tag accent */}
                <div className="absolute top-0 left-0 w-2 h-full bg-blue-500" />
                <p>
                  我出生于 <span className="font-bold text-blue-600 bg-blue-50 px-1 rounded">2001 年 7 月</span>，生于 <span className="font-bold text-indigo-600 bg-indigo-50 px-1 rounded">宁夏银川</span>。成长环境宽松自由，家人尊重个人选择。
                </p>
                <p className="mt-2.5 text-zinc-700">
                  这也造就了丰富多元的自身特质，欢迎走进陈浩的生活世界！🌟
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="bg-white neo-border p-4 sm:p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-2 h-full bg-yellow-400" />
                <p className="font-bold text-zinc-900 border-b border-dashed border-zinc-200 pb-2 mb-2 flex items-center gap-1.5">
                  👾 我是一只高精力死宅
                </p>
                <p>
                  对出去游山玩水完全无感，但精力异常旺盛，脑子里 <span className="underline decoration-yellow-400 decoration-3">idea 疯狂溢出</span>。
                </p>
                <p className="mt-2 text-zinc-705 text-sm">
                  现实中轻微社恐，但在网络上结交了一群素未谋面的电子好友！
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white neo-border p-4 sm:p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-2 h-full bg-purple-500" />
                <p className="font-bold text-zinc-900 border-b border-dashed border-zinc-200 pb-2 mb-2">
                  💼 职场与斜杠生活
                </p>
                <p>
                  曾任职 <span className="font-bold text-amber-600 bg-amber-50 px-1 rounded">国企电工</span>，现身处 <span className="font-bold text-purple-600 bg-purple-50 px-1 rounded">ToB 软件行业</span> 打拼。
                </p>
                <p className="mt-2 text-zinc-900">
                  闲暇尝试做 <span className="underline decoration-pink-400 decoration-3 font-semibold">B 站自媒体</span>，顺带接触女生情趣用品相关业态，以多重体验全面探索精彩的斜杠生活。🚀
                </p>
              </motion.div>
            </div>

            {/* Quick action helper to sign guest card and leave custom mark */}
            <div className="flex flex-wrap items-center gap-3 bg-[#e4e4e4] neo-border p-4 rounded-2xl">
              <div className="flex-1 min-w-[200px]">
                <span className="font-display font-black text-xs sm:text-sm text-black block">
                  ✨ 制作并保存你自己的「身份证」
                </span>
                <span className="text-[10.5px] text-zinc-600 font-mono block mt-0.5">
                  在右侧卡片修改内容，点击保存即可在这页留下你的痕迹！
                </span>
              </div>
              <button
                onClick={handleSignGuestbook}
                className="w-full sm:w-auto cursor-pointer bg-black hover:bg-yellow-300 text-white hover:text-black font-sans font-extrabold text-sm px-5 py-2.5 rounded-xl neo-border shadow-[2px_2px_0px_#000] flex items-center justify-center gap-2 transition-colors duration-150"
              >
                <Plus size={15} /> ✍ 留下我的影子
              </button>
            </div>

          </div>

          {/* Right Column: ID CARD (5 Cols on desktop) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <IDCard 
              data={profileData} 
              onChange={(updated) => setProfileData(updated)}
            />
            {/* Quick custom indicator */}
            <p className="text-center font-mono text-[10px] text-zinc-500 font-bold tracking-tight mt-1">
              💡 试试点击上面的 "CUSTOMIZE" 修改头像或写你的专属档案 ⚡️
            </p>
          </div>

        </section>

        {/* 3. INTERACTIVE PARADOX & CAREER STORY CARDS */}
        <section className="border-t-3 border-dashed border-black/20 pt-10 md:pt-14">
          <ParadoxCard />
        </section>

        {/* 4. THE STATEMENT SECTION (Matching the layout perfectly as in the photo!) */}
        <section className="flex flex-col items-center justify-center gap-4 py-6 md:py-10" id="statement-section">
          
          {/* Small label STATEMENT */}
          <div className="bg-white text-black neo-border px-3.5 py-1 text-center font-mono font-black text-[10px] tracking-widest uppercase shadow-[1.5px_1.5px_0px_#000]">
            STATEMENT
          </div>

          {/* Golden Yellow Hightlight Banner Card */}
          <motion.div
            className="w-full max-w-4xl bg-[#FDE047] neo-border-lg p-5 sm:p-7 text-center neo-shadow-lg relative overflow-hidden"
            whileHover={{ y: -3, rotate: 0.5 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <div className="absolute top-1 right-2 text-yellow-600/40 font-black text-5xl font-mono select-none pointer-events-none">
              ”
            </div>

            <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-black leading-snug select-all">
              每一个别人看起来非常矛盾的特质在我身上都异常合理。
            </h2>
          </motion.div>

          {/* Bold description strings under yellow banner */}
          <div className="text-center flex flex-col gap-2 mt-4 font-sans text-black">
            <h3 className="font-extrabold text-base sm:text-lg">
              我正在朝着自己喜欢的方向前进！
            </h3>
            <p className="text-xs sm:text-sm text-zinc-700 font-bold max-w-lg mx-auto leading-relaxed">
              不知道 3年、5年、10年后的我会成为什么样的人，过上什么样的生活呢？
            </p>
          </div>

        </section>

        {/* 5. USER CARD REGISTRY / EXPERIENCE GUESTS AREA */}
        <section 
          className="border-t-3 border-black pt-10 md:pt-14 pb-4" 
          id="guestbook-anchor"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[9px] font-black tracking-widest text-zinc-600 uppercase block">
                INTERACTIVE BACKEND REGISTRY
              </span>
              <h2 className="font-display font-black text-2xl tracking-tight text-black flex items-center gap-2">
                👥 来访者的定制卡片
              </h2>
              <p className="text-xs text-zinc-650 font-medium">
                制作属于你自己的卡片后，它们会动态地被放置到下方的互动卡槽中！
              </p>
            </div>

            {guestList.length > 0 && (
              <button
                onClick={clearGuestRegistry}
                className="cursor-pointer bg-white text-rose-600 border border-zinc-300 hover:bg-rose-50 text-xs font-bold font-mono px-3.5 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                title="Clear local test guest cards"
              >
                <Trash2 size={13} /> CLEAR WALL
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Render Guests list from localStorage */}
            <AnimatePresence mode="popLayout">
              {guestList.map((guest) => (
                <motion.div
                  key={guest.id}
                  layoutId={`guest-grid-${guest.id}`}
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8, y: 10 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  className="bg-white rounded-2xl neo-border p-4.5 neo-shadow flex flex-col gap-3.5 relative overflow-hidden hover:scale-[1.03] transition-transform duration-150"
                >
                  {/* Background Grid Accent */}
                  <div className="absolute inset-0 bg-[radial-gradient(#e4e4e4_1px,transparent_1px)] [background-size:12px_12px] opacity-40 pointer-events-none" />

                  {/* Header stamp */}
                  <div className="flex justify-between items-center z-10">
                    <span className="font-mono text-[8px] font-black text-zinc-500 uppercase">
                      GUEST REGISTRY ★
                    </span>
                    <span className="font-mono text-[7.5px] text-zinc-400 font-bold select-none">
                      {guest.dateCreated}
                    </span>
                  </div>

                  {/* Body Content with mini avatar */}
                  <div className="flex gap-3.5 items-center z-10">
                    {/* Square snapshot thumbnail */}
                    <div className="w-13 h-15 rounded-lg neo-border-sm bg-yellow-100 overflow-hidden shrink-0 select-none">
                      <Avatar config={guest.avatar} className="w-full h-full" isHovered={false} />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <span className="font-display font-black text-sm text-black truncate leading-tight">
                        {guest.name}
                      </span>
                      <span className="font-mono text-[9px] text-zinc-600 block mt-1 line-clamp-2 leading-snug">
                        {guest.major}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Role tag */}
                  <div className="bg-pink-100/60 rounded-lg neo-border-sm p-1.5 text-center mt-0.5 z-10">
                    <span className="font-sans font-extrabold text-[10px] text-pink-700 truncate block">
                      💼 {guest.job}
                    </span>
                  </div>

                  {/* Delete local badge */}
                  <button
                    onClick={() => {
                      const updated = guestList.filter(g => g.id !== guest.id);
                      setGuestList(updated);
                      localStorage.setItem('ximon_guest_badge_v1', JSON.stringify(updated));
                      triggerToast('🗑️ 已移除该自定义卡片！');
                    }}
                    className="absolute top-2 right-2 opacity-0 hover:opacity-100 group-hover:opacity-100 text-zinc-400 hover:text-rose-600 p-0.5 rounded cursor-pointer transition-opacity"
                    title="Remove item"
                  >
                    ×
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {guestList.length === 0 && (
              <div className="col-span-full bg-zinc-100/60 border-2 border-dashed border-zinc-300 p-8 rounded-2xl text-center flex flex-col items-center justify-center gap-2">
                <Smile size={24} className="text-zinc-400 animate-bounce" />
                <span className="font-display font-black text-sm text-zinc-650">
                  嘉宾墙空空如也！
                </span>
                <span className="text-xs text-zinc-500 max-w-xs font-medium">
                  快在上方自定义你的专属 ID 卡片，点击“留下我的影子”来成为第一个来访嘉宾吧！
                </span>
              </div>
            )}
          </div>
        </section>

      </main>

      {/* 3. STATIC RETRO COZY FOOTER */}
      <footer className="w-full bg-zinc-950 border-t-3 border-black text-white p-6 mt-16 z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] text-zinc-400">
          
          <div className="flex items-center gap-2">
            <Heart size={12} className="text-rose-500 fill-rose-500 animate-pulse" />
            <span>{profileData.name}’s World is constructed with Retro Craftsmanship & ☺ Vibe. Copyleft 2026.</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-blue-400 font-extrabold">STATUS: 🟢 MULTIPLAYER SIMULATOR ONLINE</span>
            <span>|</span>
            <a 
              href="https://xmmxovo.online/about" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white underline decoration-blue-500 decoration-2 flex items-center gap-0.5"
            >
              ORIGINAL SITE <ExternalLink size={9} />
            </a>
          </div>
        </div>
      </footer>

      {/* 4. FLOATING GLOBAL ACTION TOAST MESSAGES */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-black text-white px-5 py-3 rounded-xl neo-border border-yellow-300 text-xs font-bold font-sans shadow-xl text-center flex items-center gap-2 max-w-md w-[90%]"
          >
            <Sparkles size={14} className="text-yellow-300 shrink-0" />
            <span className="flex-1">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
