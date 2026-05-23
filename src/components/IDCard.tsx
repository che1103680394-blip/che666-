/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, RefreshCw, Check, Heart, Edit3 } from 'lucide-react';
import { CardData } from '../types';
import Avatar from './Avatar';

interface IDCardProps {
  data: CardData;
  onChange?: (updatedData: CardData) => void;
}

export default function IDCard({ data, onChange }: IDCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [stampClicked, setStampClicked] = useState(false);
  const [barcodeScanned, setBarcodeScanned] = useState(false);
  const [rotateDegree, setRotateDegree] = useState(-2); // Natural slight angle tilt

  // Active hover states for animations
  const [hoveredField, setHoveredField] = useState<string | null>(null);

  const handleFieldChange = (field: keyof CardData, value: any) => {
    if (onChange) {
      onChange({
        ...data,
        [field]: value
      });
    }
  };

  const handleAvatarChange = (avatarField: string, value: any) => {
    if (onChange) {
      onChange({
        ...data,
        avatar: {
          ...data.avatar,
          [avatarField]: value
        }
      });
    }
  };

  // Fun randomizer for visitors
  const handleRandomize = () => {
    const occupations = [
      '不熬夜的软件工程师', '摸鱼学荣誉教授', '猫咪行为观察员',
      '重度拖延症治疗师', '白日梦独角兽设计师', '佛系全栈铲屎官',
      'B站爆肝小up主', '资深Bug制造机', '高卡路里奶茶评测师'
    ];
    const majors = [
      '电气工程及其自动化', '摸鱼哲学与修仙', '深夜敲键盘工程学',
      '当代肥宅快乐水研究', '人类睡眠障碍对抗学', '脑洞溢出艺术专业',
      '宇宙碎碎念应用数学', '像素画与辣条消费学'
    ];
    const hometowns = ['浙江', '上海', '北京', '火星', '赛博坦', '喵星', '秘密基地'];
    const expressions: ('happy' | 'cool' | 'wink' | 'thinking' | 'chill')[] = [
      'happy', 'cool', 'wink', 'thinking', 'chill'
    ];
    const hairTypes: ('short-curly' | 'bangs' | 'classic' | 'beanie')[] = [
      'short-curly', 'bangs', 'classic', 'beanie'
    ];
    const names = ['东郭', '南宫', '北冥', '西门', '王多鱼', '小张', '大星', '赛博浪人'];

    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomJob = occupations[Math.floor(Math.random() * occupations.length)];
    const randomMajor = majors[Math.floor(Math.random() * majors.length)];
    const randomHometown = hometowns[Math.floor(Math.random() * hometowns.length)];
    const randomExpr = expressions[Math.floor(Math.random() * expressions.length)];
    const randomHair = hairTypes[Math.floor(Math.random() * hairTypes.length)];
    const randomHasGlasses = Math.random() > 0.4;

    const randomJacketColors = ['#F472B6', '#34D399', '#60A5FA', '#A78BFA', '#FBBF24', '#F87171'];
    const randomBgColors = ['#FEF08A', '#A7F3D0', '#C7D2FE', '#FBCFE8', '#FDE047', '#93C5FD'];

    const randomJack = randomJacketColors[Math.floor(Math.random() * randomJacketColors.length)];
    const randomBg = randomBgColors[Math.floor(Math.random() * randomBgColors.length)];

    if (onChange) {
      onChange({
        ...data,
        name: randomName,
        job: randomJob,
        major: randomMajor,
        hometown: randomHometown,
        avatar: {
          ...data.avatar,
          expression: randomExpr,
          hairType: randomHair,
          hasGlasses: randomHasGlasses,
          jacketColor: randomJack,
          bgColor: randomBg
        }
      });
    }
  };

  const triggerScan = () => {
    setBarcodeScanned(true);
    setTimeout(() => setBarcodeScanned(false), 1500);
  };

  return (
    <div className="relative select-none w-full max-w-[430px] mx-auto py-6" id="id-card-section">
      {/* Top Rotated Greeting Sticker */}
      <motion.div
        className="absolute -top-1 right-2 z-30 cursor-pointer bg-pink-400 text-black neo-border font-display font-extrabold text-[13px] px-3.5 py-1.5 rounded-full shadow-[2px_2px_0px_#000] select-none"
        style={{ transformOrigin: 'center' }}
        animate={{ rotate: [12, 16, 12] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        whileHover={{ scale: 1.15, rotate: 360, backgroundColor: '#f472b6' }}
      >
        <span className="flex items-center gap-1">
          XMMXOVO ☺
        </span>
      </motion.div>

      {/* Main Neo-Brutalist ID Card container */}
      <motion.div
        className="relative w-full bg-[#46d389] rounded-[24px] neo-border-lg p-5 neo-shadow-lg flex flex-col gap-4 overflow-hidden"
        animate={{ rotate: rotateDegree }}
        whileHover={{ rotate: 0, scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        {/* Background Decorative Grid Paper Sub-texture */}
        <div className="absolute inset-0 bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none rounded-[24px]" />

        {/* Card Header Section */}
        <div className="flex justify-between items-start z-10">
          <div className="flex flex-col">
            <h3 className="font-display font-extrabold text-3xl tracking-wide text-black leading-none uppercase">
              ID CARD
            </h3>
            <span className="font-mono text-[9px] font-bold tracking-widest text-black/80 mt-1 uppercase">
              {data.school}
            </span>
          </div>

          {/* Edit Button or Custom Toggle inside the card */}
          <button
            onClick={() => {
              setIsEditing(!isEditing);
              // Slight tilt variety feedback
              setRotateDegree(rotateDegree === 0 ? -1 : 0);
            }}
            id="customize-button"
            className="flex items-center gap-1.5 cursor-pointer bg-black text-white text-xs font-bold font-mono px-3 py-1.5 rounded-lg border-2 border-black hover:bg-yellow-300 hover:text-black transition-colors duration-200"
          >
            {isEditing ? (
              <>
                <Check size={12} className="stroke-[3]" /> DONE
              </>
            ) : (
              <>
                <Edit3 size={11} /> CUSTOMIZE
              </>
            )}
          </button>
        </div>

        {/* Two-Column Middle Section */}
        <div className="grid grid-cols-12 gap-4 items-stretch z-10" id="card-body">
          {/* Left Column: Avatar and Quick Tags */}
          <div className="col-span-5 flex flex-col gap-3">
            {/* Aspect square photo box */}
            <div 
              className="relative aspect-[4/5] w-full rounded-2xl neo-border bg-[#FDE047] overflow-hidden group select-none cursor-pointer"
              onClick={() => {
                // Cycle expressions on click for playfulness
                const expressions: ('happy' | 'cool' | 'wink' | 'thinking' | 'chill')[] = [
                  'happy', 'cool', 'wink', 'thinking', 'chill'
                ];
                const currentIndex = expressions.indexOf(data.avatar.expression);
                const nextIndex = (currentIndex + 1) % expressions.length;
                handleAvatarChange('expression', expressions[nextIndex]);
              }}
            >
              <Avatar config={data.avatar} isHovered={true} />
              
              {/* Click instruction overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-black/75 text-white font-mono text-[8px] py-1 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                CLICK TO EMOTE
              </div>
            </div>

            {/* Pill Tags */}
            <div className="flex flex-col gap-1.5 font-mono text-[10px] font-extrabold text-black">
              {isEditing ? (
                <>
                  <input
                    type="text"
                    value={data.birthday}
                    placeholder="2000.05.08"
                    onChange={(e) => handleFieldChange('birthday', e.target.value)}
                    className="w-full bg-white neo-border-sm px-1.5 py-0.5 rounded text-xs text-center font-mono font-bold"
                  />
                  <input
                    type="text"
                    value={data.hometown}
                    placeholder="浙江"
                    onChange={(e) => handleFieldChange('hometown', e.target.value)}
                    className="w-full bg-white neo-border-sm px-1.5 py-0.5 rounded text-xs text-center font-mono font-bold"
                  />
                </>
              ) : (
                <div className="flex flex-col sm:flex-row gap-1">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex-1 bg-blue-400 neo-border px-1.5 py-1 text-center rounded-lg shadow-sm font-mono truncate"
                  >
                    {data.birthday}
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: -2 }}
                    className="bg-pink-400 neo-border px-2 py-1 text-center rounded-lg shadow-sm truncate"
                  >
                    {data.hometown}
                  </motion.div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Key Details with distinctive backgrounds */}
          <div className="col-span-7 flex flex-col justify-between gap-2">
            {/* Name Block */}
            <div
              className={`flex flex-col p-2.5 rounded-xl neo-border bg-[#FDE047] transition-all duration-300 ${
                hoveredField === 'name' ? 'scale-102 -translate-y-0.5 shadow-md' : ''
              }`}
              onMouseEnter={() => setHoveredField('name')}
              onMouseLeave={() => setHoveredField(null)}
            >
              <span className="font-mono text-[8px] font-black tracking-widest text-slate-800 uppercase">
                NAME
              </span>
              {isEditing ? (
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  className="w-full bg-white neo-border-sm px-1 py-0.5 mt-0.5 rounded font-display font-black text-sm text-black outline-none"
                />
              ) : (
                <span className="font-display font-extrabold text-lg sm:text-xl text-black truncate mt-0.5">
                  {data.name}
                </span>
              )}
            </div>

            {/* Major Block */}
            <div
              className={`flex flex-col p-2.5 rounded-xl neo-border bg-[#A5F3FC] transition-all duration-300 ${
                hoveredField === 'major' ? 'scale-102 -translate-y-0.5 shadow-md' : ''
              }`}
              onMouseEnter={() => setHoveredField('major')}
              onMouseLeave={() => setHoveredField(null)}
            >
              <span className="font-mono text-[8px] font-black tracking-widest text-slate-800 uppercase">
                MAJOR
              </span>
              {isEditing ? (
                <input
                  type="text"
                  value={data.major}
                  onChange={(e) => handleFieldChange('major', e.target.value)}
                  className="w-full bg-white neo-border-sm px-1 py-0.5 mt-0.5 rounded font-mono text-xs font-bold text-black outline-none"
                />
              ) : (
                <span className="font-sans font-bold text-xs sm:text-[13px] text-gray-900 line-clamp-2 leading-tight mt-0.5">
                  {data.major}
                </span>
              )}
            </div>

            {/* Job Block */}
            <div
              className={`flex flex-col p-2.5 rounded-xl neo-border bg-[#E9D5FF] transition-all duration-300 ${
                hoveredField === 'job' ? 'scale-102 -translate-y-0.5 shadow-md' : ''
              }`}
              onMouseEnter={() => setHoveredField('job')}
              onMouseLeave={() => setHoveredField(null)}
            >
              <span className="font-mono text-[8px] font-black tracking-widest text-slate-800 uppercase">
                JOB/ROLE
              </span>
              {isEditing ? (
                <input
                  type="text"
                  value={data.job}
                  onChange={(e) => handleFieldChange('job', e.target.value)}
                  className="w-full bg-white neo-border-sm px-1 py-0.5 mt-0.5 rounded font-mono text-xs font-bold text-black outline-none"
                />
              ) : (
                <span className="font-sans font-bold text-xs sm:text-[13px] text-gray-900 truncate mt-0.5">
                  {data.job}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Customizer Avatar Configurator (Dynamic drawer that opens ONLY when clicking edit/customize) */}
        <AnimatePresence>
          {isEditing && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="z-10 bg-black/95 text-white p-3.5 rounded-xl border-2 border-black flex flex-col gap-3 font-mono text-xs"
            >
              <div className="flex items-center justify-between text-yellow-300 font-extrabold pb-1 border-b border-white/20">
                <span className="flex items-center gap-1.5"><Sparkles size={11} /> EDIT AVATAR</span>
                <button
                  onClick={handleRandomize}
                  className="cursor-pointer text-[10px] bg-yellow-400 text-black px-2 py-0.5 rounded hover:bg-white flex items-center gap-0.5 font-bold"
                >
                  <RefreshCw size={10} /> RANDOM VIBE
                </button>
              </div>

              {/* Controls Grid */}
              <div className="grid grid-cols-2 gap-2.5 text-[11px]">
                {/* Hair Type option */}
                <div className="flex flex-col gap-1">
                  <span className="text-white/70">Hair Cut:</span>
                  <select
                    value={data.avatar.hairType}
                    onChange={(e) => handleAvatarChange('hairType', e.target.value)}
                    className="bg-zinc-800 border border-zinc-700 text-white rounded p-1 font-sans font-semibold text-[11px]"
                  >
                    <option value="bangs">Bangs (刘海)</option>
                    <option value="short-curly">Curly (卷发)</option>
                    <option value="beanie">Beanie (针织帽)</option>
                    <option value="classic">Classic (经典)</option>
                  </select>
                </div>

                {/* Expressions option */}
                <div className="flex flex-col gap-1">
                  <span className="text-white/70">Expression:</span>
                  <select
                    value={data.avatar.expression}
                    onChange={(e) => handleAvatarChange('expression', e.target.value)}
                    className="bg-zinc-800 border border-zinc-700 text-white rounded p-1 font-sans font-semibold text-[11px]"
                  >
                    <option value="happy">Friendly ☺</option>
                    <option value="cool">Cool 😎</option>
                    <option value="wink">Wink 😉</option>
                    <option value="thinking">Curious 🤔</option>
                    <option value="chill">Sleepy 😴</option>
                  </select>
                </div>

                {/* Has Glasses checkbox */}
                <div className="flex items-center gap-2 mt-2">
                  <input
                    type="checkbox"
                    id="glasses-chk"
                    checked={data.avatar.hasGlasses}
                    onChange={(e) => handleAvatarChange('hasGlasses', e.target.checked)}
                    className="w-4 h-4 accent-pink-500 rounded cursor-pointer"
                  />
                  <label htmlFor="glasses-chk" className="text-white/80 cursor-pointer select-none">
                    Big Glasses
                  </label>
                </div>

                {/* Accessory Type option */}
                <div className="flex flex-col gap-1">
                  <span className="text-white/70">Accessory:</span>
                  <select
                    value={data.avatar.accessory}
                    onChange={(e) => handleAvatarChange('accessory', e.target.value)}
                    className="bg-zinc-800 border border-zinc-700 text-white rounded p-1 font-sans font-semibold text-[11px]"
                  >
                    <option value="none">None</option>
                    <option value="headphones">Headphones</option>
                    <option value="starcandy">Sparkly Blush</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Card Footer Section: Barcode and Official Badges */}
        <div className="border-t-2 border-dashed border-black/30 pt-3 flex items-center justify-between z-10" id="card-footer">
          {/* Unique ID No and Barcode */}
          <div className="flex flex-col items-start gap-1">
            <span className="font-mono text-[9px] font-black tracking-wider text-slate-800 select-all">
              ID NO. <span className="underline">{data.idNo}</span>
            </span>

            {/* Interactive scan code */}
            <div
              onClick={triggerScan}
              className="relative bg-white neo-border px-2 py-1 rounded cursor-scanner hover:bg-slate-100 transition-colors duration-150 flex items-center gap-1.5 overflow-hidden"
              title="Click to Scan Barcode"
            >
              {/* Dynamic scan line effect */}
              {barcodeScanned && (
                <motion.div
                  className="absolute inset-x-0 h-[2px] bg-red-500 z-10"
                  initial={{ top: 0 }}
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                />
              )}

              {/* Barcode representation */}
              <div className="flex items-stretch h-5 gap-[1.5px] items-center">
                <div className="w-[1.5px] bg-black h-full" />
                <div className="w-[3px] bg-black h-full" />
                <div className="w-[1px] bg-black h-full" />
                <div className="w-[4px] bg-black h-full" />
                <div className="w-[1.5px] bg-black h-full" />
                <div className="w-[1px] bg-black h-full" />
                <div className="w-[2.5px] bg-black h-full" />
                <div className="w-[3px] bg-black h-full" />
                <div className="w-[1px] bg-black h-full" />
                <div className="w-[4px] bg-black h-full" />
              </div>

              {barcodeScanned && (
                <span className="font-mono text-[9px] font-black text-red-600 animate-pulse tracking-tight select-none">
                  SCANNED!
                </span>
              )}
            </div>
          </div>

          {/* Bottom Right Interactive Rubber Stamp Sticker */}
          <motion.div
            className={`cursor-stamp flex items-center justify-center relative w-12 h-12 rounded-full border-[2.5px] border-black text-center font-display font-black text-[8px] leading-3 uppercase bg-[#FF69B4] ${
              stampClicked ? 'scale-90 bg-rose-500' : 'hover:scale-105 shadow-[2px_2px_0px_#000]'
            } transition-all duration-100 select-none`}
            style={{ transform: 'rotate(10deg)' }}
            onClick={() => {
              setStampClicked(true);
              setTimeout(() => setStampClicked(false), 200);
            }}
            whileHover={{ rotate: [-2, 12, -2, 12] }}
          >
            <div className="absolute inset-0.5 rounded-full border border-dashed border-black/40" />
            <span className="flex flex-col items-center">
              <span>{data.officialVibe}</span>
              <Heart size={6} fill="black" className="mt-0.5 text-black" />
            </span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
