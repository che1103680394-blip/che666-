/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Compass, Lightbulb, Users, Tv, ShoppingBag, Heart } from 'lucide-react';

interface Paradox {
  id: string;
  title: string;
  sub: string;
  tag1: string;
  tag1Bg: string;
  tag2: string;
  tag2Bg: string;
  icon: any;
  color: string;
  shortDesc: string;
  longDesc: string[];
  interactiveElement: 'gauge' | 'checklist' | 'quote';
  extraLabel?: string;
}

export default function ParadoxCard() {
  const [activeParadox, setActiveParadox] = useState<string | null>(null);

  const paradoxes: Paradox[] = [
    {
      id: 'energy',
      title: '高精力 & 纯死宅',
      sub: 'THE ENERGY PARADOX',
      tag1: '⚡️ 高精力',
      tag1Bg: 'bg-[#FED7AA]', // Peach
      tag2: '🏡 纯死宅',
      tag2Bg: 'bg-[#93C5FD]', // Soft blue
      icon: Lightbulb,
      color: 'bg-[#FEF08A]', // Bright Yellow
      shortDesc: '对出去游山玩水完全无感，但脑子里的 idea 却像喷泉一样疯狂溢出！',
      longDesc: [
        '🔋 脑力电池 200%：现实轻微社恐，在电脑前精力异常旺盛。',
        '💡 奇思妙想狂暴溢出：每天能想出10个改变人类（或自己）的沙雕项目。',
        '👥 电子挚友团：网络上结交了一群志同道合、从未谋面却无话不谈的数字化铁哥们！'
      ],
      interactiveElement: 'gauge',
      extraLabel: '脑洞分布图'
    },
    {
      id: 'career',
      title: '国企电工 & ToB 软件 & UP 主',
      sub: 'DOUBLE LIFE PROJECT',
      tag1: '⚡️ 曾任国企电工',
      tag1Bg: 'bg-[#FDE047]', // Yellow
      tag2: '💻 ToB 软件打拼',
      tag2Bg: 'bg-[#E9D5FF]', // Purple
      icon: Tv,
      color: 'bg-[#A7F3D0]', // Mint Green
      shortDesc: '曾手拿电工钳在工作现场挥汗，现身处 toB 软件赛道拼搏，夜里用视频剪辑释放精力与创意！',
      longDesc: [
        '🔧 昔日电工时光：电气工程出身，曾在国企现场与高低压电网相伴，练就了严谨周密的求实逻辑。',
        '📊 转型 toB 拼搏：如今身陷 toB 软件行业的最前线，将热爱的技术、业务和工程思维融会贯通。',
        '🎬 闲暇自媒体梦：剪辑视频、策划选题，在 B 站守护着一方属于自己的创意发光角落。'
      ],
      interactiveElement: 'checklist',
      extraLabel: '日常轨迹变迁'
    },
    {
      id: 'philosophy',
      title: '传统观念 & 情趣小店',
      sub: 'CONTRAST OF BUSINESS',
      tag1: '🎋 传统观念',
      tag1Bg: 'bg-[#D9F99D]', // Lime Green
      tag2: '🛍️ 情趣店主',
      tag2Bg: 'bg-[#F472B6]', // Vivid Pink
      icon: ShoppingBag,
      color: 'bg-[#BFDBFE]', // Solid light blue
      shortDesc: '佛系经营了一家女生情趣用品小店，尽管本人的观念其实还是相当传统的（咳咳）。',
      longDesc: [
        '🌸 科学且大方：谁说观念传统就不能科学健康地探讨和对待需求？',
        '🎋 佛系店主：不搞暴力营销，不刷单，全凭有缘的知音和老顾客口口相传。',
        '💖 温暖的交流站：有时小店也像是个深夜树洞，听不少小仙女倾诉成长里的探索和困惑。'
      ],
      interactiveElement: 'quote',
      extraLabel: '店长手记'
    }
  ];

  return (
    <div className="flex flex-col gap-6" id="paradox-bento-section">
      <div className="flex flex-col gap-1.5 md:pl-1">
        <div className="inline-flex items-center gap-1.5 bg-zinc-950 text-yellow-300 font-mono text-[10px] font-black px-2.5 py-1 rounded-sm border-2 border-black w-fit shadow-[2px_2px_0px_#000]">
          <Sparkles size={11} /> PARADOX & EXPERIENCE
        </div>
        <h3 className="font-display font-black text-2xl tracking-tight text-black flex items-center gap-2">
          我的三个「神奇矛盾体」
        </h3>
        <p className="text-xs text-zinc-600 font-medium">
          点击下方各个卡片，探索我极其矛盾却异常和谐的复杂组成部分 ⚡️
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {paradoxes.map((item) => {
          const IconComponent = item.icon;
          const isOpen = activeParadox === item.id;

          return (
            <motion.div
              key={item.id}
              onClick={() => setActiveParadox(isOpen ? null : item.id)}
              className={`cursor-pointer neo-border p-4.5 rounded-2xl ${item.color} neo-shadow-pop flex flex-col justify-between transition-all duration-300 relative ${
                isOpen ? 'md:col-span-1 shadow-lg' : ''
              }`}
              layout
            >
              {/* Card sub header label stamp */}
              <div className="flex justify-between items-start mb-3">
                <span className="font-mono text-[8px] font-black tracking-widest text-zinc-800 uppercase">
                  {item.sub}
                </span>
                <div className="bg-black text-white p-1 rounded-lg neo-border-sm flex items-center justify-center">
                  <IconComponent size={14} />
                </div>
              </div>

              {/* Tags Layer */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className={`px-2 py-0.5 rounded-md neo-border-sm text-[10px] font-extrabold text-black ${item.tag1Bg}`}>
                  {item.tag1}
                </span>
                <span className={`px-2 py-0.5 rounded-md neo-border-sm text-[10px] font-extrabold text-black ${item.tag2Bg}`}>
                  {item.tag2}
                </span>
              </div>

              {/* Title and Short Description */}
              <div className="mb-4">
                <h4 className="font-display font-black text-lg text-black mb-1.5">
                  {item.title}
                </h4>
                <p className="text-xs text-zinc-800 leading-relaxed font-semibold">
                  {item.shortDesc}
                </p>
              </div>

              {/* Expanded details container */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden border-t-2 border-black border-dashed pt-3 mt-1"
                    onClick={(e) => e.stopPropagation()} // Prevent bubble toggle
                  >
                    <div className="flex flex-col gap-2.5">
                      {item.longDesc.map((desc, idx) => (
                        <p key={idx} className="text-xs text-zinc-950 leading-relaxed font-semibold flex items-start gap-1.5">
                          <span>{desc}</span>
                        </p>
                      ))}

                      {/* Rendering Custom Interactive Mini-Widgets for each Card */}
                      <div className="bg-white/70 rounded-xl neo-border-sm p-3 mt-1">
                        <span className="font-mono text-[9px] font-black text-zinc-700 uppercase tracking-widest block mb-2">
                          ⚡️ {item.extraLabel}
                        </span>

                        {/* Interactive Widget Option 1: GAUGE */}
                        {item.interactiveElement === 'gauge' && (
                          <div className="flex flex-col gap-1 text-[11px] font-semibold font-mono">
                            <div className="flex justify-between items-center text-zinc-900 mb-1">
                              <span>🧙 脑洞项目创作力:</span>
                              <span className="font-extrabold text-orange-600">80% (Max)</span>
                            </div>
                            <div className="w-full h-2.5 bg-black/10 rounded-full overflow-hidden neo-border-sm mb-2">
                              <motion.div 
                                className="bg-orange-500 h-full"
                                initial={{ width: 0 }}
                                animate={{ width: '80%' }}
                                transition={{ delay: 0.2, duration: 1 }}
                              />
                            </div>
                            <div className="flex justify-between items-center text-zinc-900 mb-1">
                              <span>🔋 社交电池恢复率:</span>
                              <span className="font-extrabold text-blue-600">5% (Slow)</span>
                            </div>
                            <div className="w-full h-2.5 bg-black/10 rounded-full overflow-hidden neo-border-sm">
                              <motion.div 
                                className="bg-blue-500 h-full"
                                initial={{ width: 0 }}
                                animate={{ width: '5%' }}
                                transition={{ delay: 0.2, duration: 1 }}
                              />
                            </div>
                          </div>
                        )}

                        {/* Interactive Widget Option 2: CHECKLIST */}
                        {item.interactiveElement === 'checklist' && (
                          <div className="flex flex-col gap-1.5 text-[10px] font-semibold">
                            <div className="flex items-center gap-1.5 text-zinc-750">
                              <input type="checkbox" checked readOnly className="accent-yellow-500" />
                              <span className="line-through">早期国企阶段：手拿万用表进行设备消缺、保障供电</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-zinc-750">
                              <input type="checkbox" checked readOnly className="accent-blue-500" />
                              <span className="line-through">现在toB打拼：写文档、画架构、推进系统研发落地</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-black font-extrabold">
                              <input type="checkbox" checked readOnly className="accent-pink-500" />
                              <span className="text-pink-600">闲暇兴趣自媒体：深度剪辑B站自媒体、交流奇思妙想 🚀</span>
                            </div>
                          </div>
                        )}

                        {/* Interactive Widget Option 3: QUOTE */}
                        {item.interactiveElement === 'quote' && (
                          <div className="text-[11px] text-zinc-800 italic leading-relaxed font-medium bg-rose-50 border-l-3 border-pink-500 p-2 rounded-r-lg flex flex-col gap-1">
                            <p>“ 尽管传统，但不妨碍我追求个性的酷和温暖。我的小店只售卖快乐、科学健康与对每一份探索的尊重。 ”</p>
                            <span className="text-[9px] font-black text-pink-600 text-right not-italic">— 佛系店主陈浩 🍵</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Click prompting tag */}
              <div className="mt-3 text-right">
                <span className="font-mono text-[9px] font-extrabold text-zinc-800 uppercase tracking-widest animate-pulse">
                  {isOpen ? '▲ CLICK TO SHRINK' : '▼ CLICK TO EXPAND'}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
