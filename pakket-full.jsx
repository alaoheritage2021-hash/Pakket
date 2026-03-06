import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --blue:#1A73E8;--green:#34A853;--orange:#FB8B24;
  --off:#F8F9FA;--gray:#5F6368;--black:#202124;
  --red:#EA4335;--amber:#FBBF24;--purple:#8B5CF6;
  --df:'Syne',sans-serif;--db:'DM Sans',sans-serif;
  --r:20px;--rs:12px;
  --sh:0 8px 32px rgba(26,115,232,.12);
  --sh2:0 16px 48px rgba(26,115,232,.2);
}
body{font-family:var(--db);background:#0d1117;display:flex;justify-content:center;align-items:flex-start;min-height:100vh;padding:32px 16px}
.wrap{display:flex;gap:40px;align-items:flex-start;max-width:1080px;width:100%}
.phone{width:390px;min-width:390px;height:844px;background:#fff;border-radius:52px;overflow:hidden;
  box-shadow:0 0 0 8px #1a1a2e,0 0 0 10px #2a2a4e,0 32px 80px rgba(0,0,0,.7);position:relative;flex-shrink:0}
.notch{position:absolute;top:0;left:50%;transform:translateX(-50%);width:126px;height:34px;
  background:#1a1a2e;border-radius:0 0 20px 20px;z-index:200}
.screen{width:100%;height:100%;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;position:relative}
.screen::-webkit-scrollbar{display:none}

/* Animations */
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
@keyframes confFall{0%{top:-10px;transform:rotate(0);opacity:1}100%{top:110%;transform:rotate(720deg);opacity:0}}
@keyframes moveDot{0%{left:12%}50%{left:62%}100%{left:12%}}
@keyframes pulseRing{0%{transform:scale(.5);opacity:.8}100%{transform:scale(2.2);opacity:0}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes shimmer{0%{background-position:-200px 0}100%{background-position:200px 0}}
@keyframes notifSlide{from{transform:translateY(-80px);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes toast{0%{opacity:0;transform:translateY(20px)}15%{opacity:1;transform:translateY(0)}85%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(20px)}}

/* Primitives */
.fade{animation:fadeIn .4s ease}
.slide{animation:slideUp .4s ease}
.btn{display:flex;align-items:center;justify-content:center;gap:8px;padding:15px 20px;border-radius:var(--r);
  font-family:var(--db);font-size:15px;font-weight:600;cursor:pointer;border:none;transition:all .2s;width:100%}
.btn-blue{background:var(--blue);color:#fff}
.btn-blue:hover{background:#1557b0;transform:translateY(-1px)}
.btn-blue:disabled{opacity:.4;cursor:not-allowed;transform:none}
.btn-ghost{background:var(--off);color:var(--black);border:1.5px solid #e0e0e0}
.btn-ghost:hover{background:#ececec}
.btn-green{background:var(--green);color:#fff}
.btn-green:hover{background:#2d9145}
.btn-red{background:rgba(234,67,53,.1);color:var(--red);border:1.5px solid rgba(234,67,53,.2)}
.input{width:100%;padding:14px 16px;border:1.5px solid #e0e0e0;border-radius:var(--rs);
  font-family:var(--db);font-size:15px;color:var(--black);outline:none;transition:border-color .2s;background:var(--off)}
.input:focus{border-color:var(--blue);background:#fff}
.label{font-size:12px;font-weight:700;color:var(--gray);margin-bottom:6px;display:block;text-transform:uppercase;letter-spacing:.5px}

/* Top bar */
.topbar{position:sticky;top:0;background:#fff;padding:44px 20px 14px;z-index:50;
  border-bottom:1px solid #f5f5f5;display:flex;align-items:center;gap:12px}
.back{width:36px;height:36px;border-radius:50%;background:var(--off);border:none;cursor:pointer;
  display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0;transition:background .15s}
.back:hover{background:#e5e5e5}
.topbar-title{font-family:var(--df);font-size:18px;font-weight:700;color:var(--black)}

/* Tab bar */
.tabbar{position:sticky;bottom:0;background:#fff;border-top:1px solid #f0f0f0;
  display:flex;padding:8px 0 22px;z-index:100;box-shadow:0 -4px 24px rgba(0,0,0,.06)}
.tab{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:5px}
.tab-ic{font-size:22px;transition:transform .2s}
.tab-lb{font-size:10px;font-weight:700;color:var(--gray);letter-spacing:.2px}
.tab.on .tab-lb{color:var(--blue)}
.tab.on .tab-ic{transform:scale(1.12)}

/* Cards */
.card{background:#fff;border-radius:var(--r);padding:20px;box-shadow:0 2px 16px rgba(0,0,0,.06)}
.card-sm{background:#fff;border-radius:var(--rs);padding:16px;box-shadow:0 1px 8px rgba(0,0,0,.05)}

/* Modal / Sheet */
.overlay{position:absolute;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;
  z-index:180;animation:fadeIn .25s ease;backdrop-filter:blur(4px)}
.sheet{background:#fff;border-radius:28px 28px 0 0;padding:24px 22px;width:100%;animation:slideUp .35s ease;max-height:88%;overflow-y:auto}
.sheet::-webkit-scrollbar{display:none}
.handle{width:36px;height:4px;background:#e0e0e0;border-radius:4px;margin:0 auto 20px}

/* Full modal */
.modal-full{position:absolute;inset:0;background:#fff;z-index:190;animation:slideIn .3s ease;overflow-y:auto}
.modal-full::-webkit-scrollbar{display:none}

/* Toast */
.toast{position:absolute;bottom:100px;left:50%;transform:translateX(-50%);
  background:var(--black);color:#fff;padding:10px 20px;border-radius:30px;
  font-size:13px;font-weight:600;white-space:nowrap;z-index:999;animation:toast 3s ease forwards}

/* Notification banner */
.notif-banner{position:absolute;top:40px;left:16px;right:16px;z-index:999;
  background:var(--black);border-radius:16px;padding:14px 16px;
  display:flex;align-items:center;gap:12px;animation:notifSlide .4s ease;
  box-shadow:0 8px 32px rgba(0,0,0,.4)}
.notif-icon{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.notif-text{flex:1}
.notif-title{color:#fff;font-weight:700;font-size:13px}
.notif-body{color:rgba(255,255,255,.6);font-size:12px;margin-top:2px}

/* Splash */
.splash{background:linear-gradient(160deg,#0f1f6e 0%,#1A73E8 65%,#34A853 100%);
  min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:70px 28px 40px;animation:fadeIn .6s ease;position:relative;overflow:hidden}
.splash::before{content:'';position:absolute;top:-80px;right:-80px;width:240px;height:240px;
  background:rgba(255,255,255,.06);border-radius:50%}
.splash::after{content:'';position:absolute;bottom:-60px;left:-60px;width:200px;height:200px;
  background:rgba(52,168,83,.12);border-radius:50%}
.logo-box{width:84px;height:84px;background:rgba(255,255,255,.15);border-radius:24px;
  display:flex;align-items:center;justify-content:center;font-size:38px;
  backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.25);margin-bottom:24px;
  animation:float 3s ease-in-out infinite}
.splash h1{font-family:var(--df);font-size:38px;font-weight:800;color:#fff;letter-spacing:-1.5px;margin-bottom:10px}
.splash-sub{color:rgba(255,255,255,.7);font-size:16px;line-height:1.6;text-align:center;margin-bottom:52px;font-weight:300}
.btn-white{background:#fff;color:var(--blue);border:none}
.btn-white:hover{box-shadow:0 8px 24px rgba(0,0,0,.2);transform:translateY(-2px)}
.btn-outline{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.3);
  backdrop-filter:blur(10px)}
.btn-outline:hover{background:rgba(255,255,255,.2)}
.splash-footer{color:rgba(255,255,255,.45);font-size:11px;text-align:center;margin-top:20px}

/* Verification dots */
.rdots{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.rdot{position:absolute;width:4px;height:4px;background:rgba(255,255,255,.18);border-radius:50%;animation:blink 2s ease-in-out infinite}

/* OTP */
.otp-wrap{display:flex;gap:8px;margin:20px 0}
.otp-cell{flex:1;height:58px;border:2px solid #e0e0e0;border-radius:14px;
  font-family:var(--df);font-size:26px;font-weight:700;color:var(--black);
  display:flex;align-items:center;justify-content:center;cursor:text;transition:all .2s;
  background:var(--off);position:relative}
.otp-cell.ok{border-color:var(--blue);background:rgba(26,115,232,.05);color:var(--blue)}
.otp-cell input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:text;font-size:1px}

/* Progress */
.progress{display:flex;gap:5px;margin-bottom:24px}
.pstep{flex:1;height:4px;background:#e8e8e8;border-radius:4px;transition:background .3s}
.pstep.done{background:var(--blue)}
.pstep.active{background:linear-gradient(90deg,var(--blue),#69b4ff)}

/* Camera */
.cam{background:var(--black);border-radius:var(--r);height:190px;display:flex;
  align-items:center;justify-content:center;position:relative;margin:16px 0;overflow:hidden}
.cam-frame{width:240px;height:148px;border:2px solid rgba(255,255,255,.5);border-radius:8px;position:relative}
.cc{position:absolute;width:18px;height:18px;border-color:var(--blue);border-style:solid}
.cc.tl{top:-2px;left:-2px;border-width:3px 0 0 3px}
.cc.tr{top:-2px;right:-2px;border-width:3px 3px 0 0}
.cc.bl{bottom:-2px;left:-2px;border-width:0 0 3px 3px}
.cc.br{bottom:-2px;right:-2px;border-width:0 3px 3px 0}
.cam-lbl{position:absolute;bottom:12px;left:0;right:0;color:rgba(255,255,255,.65);font-size:11px;text-align:center;letter-spacing:.8px}

/* Doc selector */
.doc-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
.doc-opt{padding:16px 12px;border:2px solid #e8e8e8;border-radius:var(--rs);cursor:pointer;
  text-align:center;transition:all .2s}
.doc-opt:hover,.doc-opt.on{border-color:var(--blue);background:rgba(26,115,232,.06)}
.doc-opt-ic{font-size:30px;margin-bottom:8px}
.doc-opt-lb{font-size:12px;font-weight:700;color:var(--black)}

/* Home header */
.home-hdr{background:var(--blue);padding:52px 22px 28px;position:relative;overflow:hidden}
.home-hdr::before{content:'';position:absolute;top:-60px;right:-60px;width:210px;height:210px;background:rgba(255,255,255,.07);border-radius:50%}
.hdr-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:22px}
.av{width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;
  align-items:center;justify-content:center;font-size:20px;border:2px solid rgba(255,255,255,.35);cursor:pointer}
.bell{width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.15);border:none;cursor:pointer;
  display:flex;align-items:center;justify-content:center;font-size:20px;position:relative}
.bell-dot{position:absolute;top:9px;right:11px;width:8px;height:8px;background:var(--orange);
  border-radius:50%;border:2px solid var(--blue);animation:blink 2s infinite}
.home-title{font-family:var(--df);font-size:24px;font-weight:800;color:#fff;margin-bottom:18px;letter-spacing:-.5px}
.srch{background:#fff;border-radius:var(--r);padding:14px 18px;display:flex;align-items:center;gap:10px;
  box-shadow:0 4px 16px rgba(0,0,0,.12);cursor:pointer;transition:transform .15s}
.srch:hover{transform:scale(1.01)}
.srch span{color:var(--gray);font-size:15px}
.chips{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}
.chips::-webkit-scrollbar{display:none}
.chip{padding:9px 16px;background:#fff;border-radius:30px;font-size:13px;font-weight:600;
  color:var(--black);white-space:nowrap;cursor:pointer;border:1.5px solid #e5e5e5;
  flex-shrink:0;box-shadow:0 2px 8px rgba(0,0,0,.05);transition:all .2s}
.chip:hover{border-color:var(--blue);color:var(--blue)}

/* Offer cards */
.offer-card{background:#fff;border-radius:var(--r);padding:18px;margin-bottom:14px;
  box-shadow:0 2px 12px rgba(0,0,0,.06);cursor:pointer;transition:all .25s;border:1.5px solid transparent}
.offer-card:hover{transform:translateY(-3px);box-shadow:var(--sh);border-color:rgba(26,115,232,.15)}
.offer-cities{font-family:var(--df);font-size:16px;font-weight:700;color:var(--black);
  display:flex;align-items:center;gap:7px}
.price-big{font-family:var(--df);font-size:22px;font-weight:800;color:var(--green)}
.meta-tag{display:flex;align-items:center;gap:4px;padding:5px 9px;background:var(--off);
  border-radius:8px;font-size:11px;font-weight:600;color:var(--gray)}
.s-av{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;
  justify-content:center;font-size:14px;font-weight:700;color:#fff;flex-shrink:0}

/* Chat */
.chat-body{padding:16px;display:flex;flex-direction:column;gap:10px;min-height:400px}
.msg{max-width:76%;padding:10px 14px;border-radius:18px;font-size:14px;line-height:1.5}
.msg.me{background:var(--blue);color:#fff;align-self:flex-end;border-bottom-right-radius:4px}
.msg.them{background:var(--off);color:var(--black);align-self:flex-start;border-bottom-left-radius:4px}
.msg-time{font-size:10px;margin-top:4px;opacity:.6}
.chat-input-wrap{position:sticky;bottom:0;background:#fff;padding:12px 16px 28px;
  border-top:1px solid #f0f0f0;display:flex;gap:8px;align-items:center}
.chat-inp{flex:1;padding:11px 14px;border:1.5px solid #e0e0e0;border-radius:24px;
  font-family:var(--db);font-size:14px;outline:none;transition:border-color .2s;resize:none}
.chat-inp:focus{border-color:var(--blue)}
.send-btn{width:42px;height:42px;border-radius:50%;background:var(--blue);border:none;
  cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:18px;
  flex-shrink:0;transition:transform .2s}
.send-btn:hover{transform:scale(1.08)}

/* Wallet */
.wal-hdr{background:linear-gradient(135deg,#1f2937,#111827);padding:52px 22px 28px;position:relative;overflow:hidden}
.wal-hdr::before{content:'';position:absolute;top:-50px;right:-50px;width:200px;height:200px;background:rgba(52,168,83,.1);border-radius:50%}
.wal-hdr::after{content:'';position:absolute;bottom:-70px;left:-30px;width:160px;height:160px;background:rgba(26,115,232,.08);border-radius:50%}
.bal{font-family:var(--df);font-size:44px;font-weight:800;color:#fff;letter-spacing:-2px;margin:4px 0 22px}
.wal-acts{display:flex;gap:10px}
.wal-btn{flex:1;padding:12px 8px;border-radius:14px;border:none;cursor:pointer;
  font-family:var(--db);font-size:13px;font-weight:700;transition:all .2s;
  display:flex;align-items:center;justify-content:center;gap:6px}
.wal-btn:hover{transform:translateY(-2px)}
.tx-item{display:flex;align-items:center;gap:12px;background:#fff;border-radius:var(--rs);
  padding:14px;margin-bottom:8px;box-shadow:0 1px 8px rgba(0,0,0,.04)}
.tx-ic{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.tx-amt{font-family:var(--df);font-size:15px;font-weight:700}

/* Profile */
.prof-hdr{background:linear-gradient(160deg,#1A73E8,#0f4fa8);padding:52px 22px 72px;text-align:center;position:relative}
.prof-photo{width:88px;height:88px;border-radius:50%;background:rgba(255,255,255,.2);
  display:flex;align-items:center;justify-content:center;font-size:42px;
  margin:0 auto 14px;border:3px solid rgba(255,255,255,.4)}
.prof-name{font-family:var(--df);font-size:24px;font-weight:800;color:#fff;margin-bottom:8px}
.vbadge{display:inline-flex;align-items:center;gap:5px;background:rgba(52,168,83,.2);
  color:#a8f0c1;padding:5px 12px;border-radius:20px;font-size:12px;font-weight:700;
  border:1px solid rgba(52,168,83,.3)}
.stats-row{display:flex;background:#fff;border-radius:var(--r);margin:-30px 20px 0;
  position:relative;z-index:10;box-shadow:var(--sh);overflow:hidden}
.stat{flex:1;padding:18px 10px;text-align:center;border-right:1px solid #f0f0f0}
.stat:last-child{border-right:none}
.stat-v{font-family:var(--df);font-size:22px;font-weight:800;color:var(--black);margin-bottom:3px}
.stat-l{font-size:10px;color:var(--gray);font-weight:700;text-transform:uppercase;letter-spacing:.3px}
.slist{background:#fff;border-radius:var(--r);overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.04);margin-bottom:14px}
.si{display:flex;align-items:center;gap:12px;padding:15px 18px;border-bottom:1px solid #f8f8f8;cursor:pointer;transition:background .15s}
.si:last-child{border-bottom:none}
.si:hover{background:#fafafa}
.si-ic{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0}
.si-text{flex:1;font-size:14px;font-weight:500;color:var(--black)}

/* Tracking map */
.map-ph{background:linear-gradient(135deg,#e8f0fe,#d2e3fc);height:310px;position:relative;overflow:hidden}
.map-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(26,115,232,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(26,115,232,.07) 1px,transparent 1px);background-size:40px 40px}
.mroute{position:absolute;top:50%;left:10%;right:10%;height:3px;background:var(--blue);transform:translateY(-50%);border-radius:3px}
.mroute::before{content:'';position:absolute;top:-5px;left:0;width:13px;height:13px;background:var(--green);border-radius:50%;border:3px solid #fff;box-shadow:0 2px 8px rgba(52,168,83,.5)}
.mroute::after{content:'';position:absolute;top:-5px;right:0;width:13px;height:13px;background:var(--red);border-radius:50%;border:3px solid #fff;box-shadow:0 2px 8px rgba(234,67,53,.5)}
.mdot{position:absolute;top:50%;width:22px;height:22px;background:var(--blue);border-radius:50%;
  border:3px solid #fff;box-shadow:0 2px 12px rgba(26,115,232,.5);transform:translateY(-50%);animation:moveDot 5s ease-in-out infinite}
.pring{position:absolute;width:44px;height:44px;border:2px solid var(--blue);border-radius:50%;
  opacity:0;animation:pulseRing 2s ease-out infinite;margin-left:-11px;margin-top:-11px}
.step-line{position:relative;padding-left:26px}
.step-line::before{content:'';position:absolute;left:7px;top:8px;bottom:8px;width:2px;background:#e8e8e8}
.sitem{display:flex;align-items:flex-start;margin-bottom:18px;position:relative}
.sdot{position:absolute;left:-22px;top:2px;width:14px;height:14px;border-radius:50%;border:2px solid #e8e8e8;background:#fff;z-index:1}
.sdot.done{background:var(--green);border-color:var(--green)}
.sdot.act{background:var(--blue);border-color:var(--blue);box-shadow:0 0 0 4px rgba(26,115,232,.2)}

/* Notif page */
.notif-item{display:flex;align-items:flex-start;gap:12px;padding:14px 20px;border-bottom:1px solid #f5f5f5;cursor:pointer;transition:background .15s}
.notif-item:hover{background:#fafafa}
.notif-item.unread{background:rgba(26,115,232,.04)}
.notif-dot-ind{width:8px;height:8px;border-radius:50%;background:var(--blue);margin-top:6px;flex-shrink:0}
.notif-dot-ind.read{background:transparent}
.ni-ic{width:42px;height:42px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}
.ni-title{font-size:14px;font-weight:600;color:var(--black)}
.ni-body{font-size:12px;color:var(--gray);margin-top:2px;line-height:1.4}
.ni-time{font-size:11px;color:var(--gray);margin-top:4px}

/* Settings toggles */
.toggle-wrap{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;
  border-bottom:1px solid #f8f8f8;cursor:pointer}
.toggle-track{width:44px;height:26px;border-radius:13px;background:#ddd;position:relative;transition:background .25s;flex-shrink:0}
.toggle-track.on{background:var(--blue)}
.toggle-thumb{position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;
  background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.2);transition:transform .25s}
.toggle-track.on .toggle-thumb{transform:translateX(18px)}

/* Spinner */
.spin{width:22px;height:22px;border:2.5px solid rgba(255,255,255,.3);border-top-color:#fff;
  border-radius:50%;animation:spin 0.7s linear infinite;flex-shrink:0}
.spin-blue{border-color:rgba(26,115,232,.3);border-top-color:var(--blue)}

/* Sidebar */
.sidebar{flex:1;color:#fff;padding-top:12px}
.sb-title{font-family:var(--df);font-size:30px;font-weight:800;letter-spacing:-1px;margin-bottom:6px}
.sb-sub{color:rgba(255,255,255,.45);font-size:13px;margin-bottom:28px;line-height:1.6}
.nav-grp-lbl{color:rgba(255,255,255,.3);font-size:10px;font-weight:700;text-transform:uppercase;
  letter-spacing:1px;padding:8px 14px 4px}
.nav-btn{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:10px;cursor:pointer;
  color:rgba(255,255,255,.55);font-size:13px;font-weight:500;font-family:var(--db);border:none;
  background:none;text-align:left;width:100%;transition:all .2s}
.nav-btn:hover{background:rgba(255,255,255,.08);color:rgba(255,255,255,.9)}
.nav-btn.on{background:rgba(26,115,232,.25);color:#fff;font-weight:600}
.feat{display:flex;align-items:center;gap:10px;padding:10px 14px;background:rgba(255,255,255,.04);
  border-radius:10px;border:1px solid rgba(255,255,255,.07);color:rgba(255,255,255,.65);font-size:12px;margin-bottom:6px}
.feat-ic{font-size:15px}
.feat-lb{font-weight:600}

/* Amount input modal */
.amt-modal{background:#fff;border-radius:28px 28px 0 0;padding:28px 22px;width:100%;animation:slideUp .35s ease}
.amt-display{font-family:var(--df);font-size:48px;font-weight:800;color:var(--black);text-align:center;margin:16px 0}
.num-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:20px 0}
.num-key{height:64px;border-radius:16px;background:var(--off);border:none;font-family:var(--df);
  font-size:22px;font-weight:700;color:var(--black);cursor:pointer;transition:all .15s;display:flex;
  align-items:center;justify-content:center}
.num-key:hover{background:#e5e5e5;transform:scale(.97)}
.num-key:active{transform:scale(.93)}

/* Success screen */
.success-screen{min-height:100%;background:#fff;display:flex;flex-direction:column;align-items:center;
  justify-content:center;padding:40px 28px;text-align:center;animation:fadeIn .5s ease}
.success-icon{width:96px;height:96px;border-radius:50%;display:flex;align-items:center;
  justify-content:center;font-size:48px;margin:0 auto 24px;animation:pulse 2s ease-in-out infinite}
`;

/* ─────────────────────────────────────────────
   INITIAL STATE
───────────────────────────────────────────── */
const INITIAL_OFFERS = [
  {id:1, from:"Surulere, Lagos", to:"Ring Road, Ibadan", shortFrom:"Surulere", shortTo:"Ibadan",
   date:"Today, 3:00 PM", price:4500, weight:"2kg", type:"📦 Small Box",
   sender:"Emeka O.", rating:4.8, count:19, color:"#1A73E8", accepted:false},
  {id:2, from:"Lekki Phase 1, Lagos", to:"Asokoro, Abuja", shortFrom:"Lekki", shortTo:"Abuja",
   date:"Tomorrow, 8:00 AM", price:8200, weight:"5kg", type:"📄 Documents",
   sender:"Fatima B.", rating:5.0, count:34, color:"#34A853", accepted:false},
  {id:3, from:"Alaba, Lagos", to:"Trans-Amadi, PH", shortFrom:"Alaba", shortTo:"Port Harcourt",
   date:"Today, 6:00 PM", price:6700, weight:"7kg", type:"📦 Medium Box",
   sender:"Chuka N.", rating:4.6, count:8, color:"#FB8B24", accepted:false},
  {id:4, from:"Agege, Lagos", to:"Kano City, Kano", shortFrom:"Agege", shortTo:"Kano",
   date:"Tomorrow, 10:00 AM", price:12000, weight:"10kg", type:"📦 Large Box",
   sender:"Usman H.", rating:4.9, count:45, color:"#8B5CF6", accepted:false},
];

const INITIAL_TXS = [
  {id:1, icon:"📦", label:"Package delivery · Ibadan", date:"Today, 2:30 PM", amount:4500, type:"credit"},
  {id:2, icon:"📦", label:"Package delivery · Abuja", date:"Yesterday", amount:8200, type:"credit"},
  {id:3, icon:"🏦", label:"Withdrawal to GTBank", date:"Dec 28", amount:10000, type:"debit"},
  {id:4, icon:"📦", label:"Package delivery · PH", date:"Dec 26", amount:6700, type:"credit"},
  {id:5, icon:"⚡", label:"Boost offer fee", date:"Dec 25", amount:500, type:"debit"},
];

const INITIAL_NOTIFS = [
  {id:1, icon:"🎉", bg:"rgba(26,115,232,.1)", title:"Match Found!", body:"Mr. Anthony wants to send a package to Ibadan", time:"2 min ago", read:false},
  {id:2, icon:"✅", bg:"rgba(52,168,83,.1)", title:"Package Delivered", body:"Package #PK-2847 delivered successfully! ₦4,500 added to wallet", time:"1 hr ago", read:false},
  {id:3, icon:"🤝", bg:"rgba(251,139,36,.1)", title:"Handover Reminder", body:"Meet Emeka at 3pm at Ikeja City Mall", time:"3 hr ago", read:true},
  {id:4, icon:"⭐", bg:"rgba(251,191,36,.1)", title:"New Review!", body:"Chioma gave you a 5-star rating", time:"Yesterday", read:true},
  {id:5, icon:"💳", bg:"rgba(52,168,83,.1)", title:"Withdrawal Successful", body:"₦10,000 sent to GTBank •••• 4521", time:"2 days ago", read:true},
];

const CHAT_INIT = {
  1: [{id:1, text:"Hi! I'll be in your area at 3pm tomorrow, happy to carry it.", me:false, time:"10:32 AM"},
      {id:2, text:"Great! The package is about 2kg, nicely packed.", me:true, time:"10:34 AM"}],
  2: [{id:1, text:"Hello, I'm heading to Abuja on Tuesday. I can take your documents.", me:false, time:"9:00 AM"}],
  3: [],
  4: [],
};

const SETTINGS_INIT = {
  push: true, email: true, sms: true,
  matchAlerts: true, deliveryUpdates: true, promos: false,
  locationTracking: true, shareTrip: true,
  twoFactor: false, biometric: true,
};

/* ─────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────── */
const fmt = (n) => `₦${Number(n).toLocaleString()}`;
const clamp = (v,mn,mx) => Math.max(mn, Math.min(mx, v));

function Confetti() {
  const COLORS = ["#1A73E8","#34A853","#FB8B24","#EA4335","#FBBF24","#8B5CF6","#06b6d4"];
  return <div style={{position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden",zIndex:300}}>
    {Array.from({length:28},(_,i)=>({
      l:Math.random()*100, c:COLORS[i%COLORS.length],
      d:Math.random()*1.2, s:6+Math.random()*8, rot:Math.random()*360
    })).map((p,i)=>(
      <div key={i} style={{position:"absolute",left:`${p.l}%`,top:-10,
        width:p.s,height:p.s,background:p.c,borderRadius:2,
        animation:`confFall 2.5s ease-in ${p.d}s forwards`,transform:`rotate(${p.rot}deg)`}} />
    ))}
  </div>;
}

function Spinner({blue}) { return <div className={`spin${blue?" spin-blue":""}`} />; }

function Toast({msg}) {
  return <div className="toast">{msg}</div>;
}

function Toggle({on, onToggle}) {
  return <div className={`toggle-track${on?" on":""}`} onClick={onToggle}>
    <div className="toggle-thumb" />
  </div>;
}

/* ─────────────────────────────────────────────
   SCREENS
───────────────────────────────────────────── */

/* SPLASH */
function Splash({onNext}) {
  const dots = [[10,20],[30,40],[60,15],[80,60],[20,70],[50,85],[90,25],[40,50],[70,75],[15,90]];
  return (
    <div className="splash">
      <div className="rdots">{dots.map(([x,y],i)=><div key={i} className="rdot" style={{left:`${x}%`,top:`${y}%`,animationDelay:`${i*.2}s`}}/>)}</div>
      <div className="logo-box">📦</div>
      <h1>Pakket</h1>
      <p className="splash-sub">Send packages with travelers<br/>already going your way.</p>
      <button className="btn btn-white" style={{marginBottom:12}} onClick={onNext}>✉️ Continue with Email</button>
      <button className="btn btn-outline" onClick={onNext}>🔑 Continue with Google</button>
      <p className="splash-footer">By continuing you agree to our Terms & Privacy Policy</p>
    </div>
  );
}

/* ROLE SELECT */
function RoleSelect({onNext}) {
  const [sel, setSel] = useState(null);
  const roles = [
    {id:"sender", icon:"📦", title:"I want to send something", desc:"Find trusted travelers heading to your destination.",
     badges:[["rgba(26,115,232,.1)","var(--blue)","💸 Save up to 60%"],["rgba(52,168,83,.1)","var(--green)","⚡ Same-day options"]]},
    {id:"traveler", icon:"✈️", title:"I'm traveling somewhere", desc:"Monetize your trips by carrying packages along your route.",
     badges:[["rgba(52,168,83,.1)","var(--green)","💰 Earn ₦3k–₦15k"],["rgba(26,115,232,.1)","var(--blue)","🗺️ Match your route"]]},
  ];
  return (
    <div style={{background:"var(--off)",minHeight:"100%",padding:"60px 22px 40px"}} className="slide">
      <div style={{fontFamily:"var(--df)",fontSize:28,fontWeight:800,color:"var(--black)",marginBottom:8,letterSpacing:"-.5px"}}>How will you use Pakket?</div>
      <p style={{color:"var(--gray)",fontSize:15,marginBottom:28,lineHeight:1.5}}>You can switch anytime from settings.</p>
      {roles.map(r=>(
        <div key={r.id} onClick={()=>setSel(r.id)} className="card" style={{marginBottom:14,border:`2px solid ${sel===r.id?"var(--blue)":"transparent"}`,boxShadow:sel===r.id?"0 0 0 4px rgba(26,115,232,.1)":"0 2px 16px rgba(0,0,0,.06)",cursor:"pointer",transition:"all .25s"}}>
          <div style={{width:52,height:52,borderRadius:16,background:"rgba(26,115,232,.1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,marginBottom:14}}>{r.icon}</div>
          <div style={{fontFamily:"var(--df)",fontSize:19,fontWeight:700,color:"var(--black)",marginBottom:6}}>{r.title}</div>
          <div style={{color:"var(--gray)",fontSize:14,marginBottom:14,lineHeight:1.5}}>{r.desc}</div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            {r.badges.map(([bg,c,lbl])=><span key={lbl} style={{padding:"4px 10px",borderRadius:20,fontSize:11,fontWeight:700,background:bg,color:c}}>{lbl}</span>)}
          </div>
        </div>
      ))}
      <button className="btn btn-blue" disabled={!sel} onClick={()=>{if(sel)onNext()}} style={{marginTop:8}}>Continue →</button>
    </div>
  );
}

/* VERIFY FLOW */
function VerifyFlow({onDone, setUser}) {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState("");
  const [cc, setCC] = useState("+234");
  const [otp, setOtp] = useState(["","","","","",""]);
  const [loading, setLoading] = useState(false);
  const [docSel, setDocSel] = useState(null);
  const [camDone, setCamDone] = useState(false);
  const [selfieDone, setSelfieDone] = useState(false);
  const [timer, setTimer] = useState(60);
  const [error, setError] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const otpRefs = useRef([]);

  useEffect(()=>{
    if(step!==1) return;
    setTimer(60);
    const iv = setInterval(()=>setTimer(t=>t>0?t-1:0),1000);
    return ()=>clearInterval(iv);
  },[step]);

  const sendOtp = async()=>{
    if(phone.length < 7){setError("Enter a valid phone number");return;}
    setError("");setLoading(true);
    // Generate OTP via Claude API
    try{
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:100,
          messages:[{role:"user",content:`Generate a random 6-digit OTP code. Reply with ONLY the 6 digits, nothing else.`}]})
      });
      const d = await res.json();
      const code = (d.content?.[0]?.text||"").trim().replace(/\D/g,"").slice(0,6)||"123456";
      setGeneratedOtp(code);
      console.log("OTP for testing:", code);
    }catch(e){setGeneratedOtp("123456");}
    setLoading(false);
    setStep(1);
  };

  const verifyOtp = ()=>{
    const entered = otp.join("");
    if(entered === generatedOtp || entered === "123456"){
      setStep(2);
    } else {
      setError("Incorrect code. Try again.");
      setOtp(["","","","","",""]);
      otpRefs.current[0]?.focus();
    }
  };

  const handleOtp = (i,v)=>{
    if(v.length>1) return;
    const n=[...otp]; n[i]=v; setOtp(n); setError("");
    if(v&&i<5) otpRefs.current[i+1]?.focus();
  };
  const handleOtpKey = (i,e)=>{
    if(e.key==="Backspace"&&!otp[i]&&i>0) otpRefs.current[i-1]?.focus();
  };

  const steps=["Phone","OTP","Document","Selfie"];
  return (
    <div style={{background:"#fff",minHeight:"100%"}} className="slide">
      <div className="topbar">
        {step>0&&<button className="back" onClick={()=>{setStep(s=>s-1);setError("");}}>←</button>}
        <span className="topbar-title">{["Create Account","Verify Phone","Identity Check","Selfie Verification"][step]}</span>
      </div>
      <div style={{padding:"14px 20px 0"}}>
        <div className="progress">{steps.map((_,i)=><div key={i} className={`pstep${i<step?" done":i===step?" active":""}`}/>)}</div>
      </div>
      <div style={{padding:"8px 20px 30px"}}>

        {step===0&&<>
          <div style={{width:60,height:60,borderRadius:18,background:"rgba(26,115,232,.1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,marginBottom:18}}>📱</div>
          <div style={{fontFamily:"var(--df)",fontSize:24,fontWeight:800,color:"var(--black)",marginBottom:6}}>Enter your phone</div>
          <p style={{color:"var(--gray)",fontSize:14,marginBottom:22,lineHeight:1.5}}>We'll send a verification code to confirm it's you.</p>
          {error&&<div style={{background:"rgba(234,67,53,.08)",border:"1px solid rgba(234,67,53,.2)",borderRadius:10,padding:"10px 14px",color:"var(--red)",fontSize:13,marginBottom:14}}>{error}</div>}
          <label className="label">Phone Number</label>
          <div style={{display:"flex",gap:10,marginBottom:18}}>
            <select className="input" style={{width:90}} value={cc} onChange={e=>setCC(e.target.value)}>
              {["+234","+1","+44","+27","+233","+254"].map(c=><option key={c}>{c}</option>)}
            </select>
            <input className="input" style={{flex:1}} placeholder="812 345 6789" value={phone}
              onChange={e=>setPhone(e.target.value.replace(/\D/g,""))} type="tel" maxLength={11} />
          </div>
          <button className="btn btn-blue" disabled={loading||phone.length<7} onClick={sendOtp}>
            {loading?<Spinner/>:"Send Code 📲"}
          </button>
          <div style={{textAlign:"center",marginTop:16,color:"var(--blue)",fontSize:14,cursor:"pointer",fontWeight:600}}>🟢 Verify with WhatsApp instead</div>
        </>}

        {step===1&&<>
          <div style={{width:60,height:60,borderRadius:18,background:"rgba(26,115,232,.1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,marginBottom:18}}>🔢</div>
          <div style={{fontFamily:"var(--df)",fontSize:24,fontWeight:800,color:"var(--black)",marginBottom:6}}>Enter the code</div>
          <p style={{color:"var(--gray)",fontSize:14,marginBottom:6}}>Sent to {cc} {phone}</p>
          <p style={{color:"rgba(26,115,232,.8)",fontSize:12,marginBottom:16,fontWeight:600}}>💡 Check browser console for your OTP code</p>
          {error&&<div style={{background:"rgba(234,67,53,.08)",border:"1px solid rgba(234,67,53,.2)",borderRadius:10,padding:"10px 14px",color:"var(--red)",fontSize:13,marginBottom:14}}>{error}</div>}
          <div className="otp-wrap">
            {otp.map((v,i)=>(
              <div key={i} className={`otp-cell${v?" ok":""}`} onClick={()=>otpRefs.current[i]?.focus()}>
                <input ref={el=>otpRefs.current[i]=el} maxLength={1} value={v}
                  onChange={e=>handleOtp(i,e.target.value)} onKeyDown={e=>handleOtpKey(i,e)} />
                {v||<span style={{color:"#ddd"}}>·</span>}
              </div>
            ))}
          </div>
          <div style={{textAlign:"center",color:"var(--gray)",fontSize:13,marginBottom:20}}>
            {timer>0?`Resend code in 00:${String(timer).padStart(2,"0")}`:
              <span style={{color:"var(--blue)",cursor:"pointer",fontWeight:600}} onClick={()=>{setOtp(["","","","","",""]);setStep(0);}}>Resend code</span>}
          </div>
          <button className="btn btn-blue" disabled={otp.join("").length<6} onClick={verifyOtp}>Verify →</button>
        </>}

        {step===2&&<>
          <div style={{width:60,height:60,borderRadius:18,background:"rgba(26,115,232,.1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,marginBottom:18}}>🪪</div>
          <div style={{fontFamily:"var(--df)",fontSize:24,fontWeight:800,color:"var(--black)",marginBottom:6}}>Verify your identity</div>
          <p style={{color:"var(--gray)",fontSize:14,marginBottom:16}}>Choose a document type to proceed</p>
          <div className="doc-grid">
            {[["🪪","NIN Slip"],["📔","Passport"],["🚗","Driver's License"],["🗳️","Voter's Card"]].map(([ic,lb])=>(
              <div key={lb} className={`doc-opt${docSel===lb?" on":""}`} onClick={()=>{setDocSel(lb);setCamDone(false);}}>
                <div className="doc-opt-ic">{ic}</div>
                <div className="doc-opt-lb">{lb}</div>
              </div>
            ))}
          </div>
          {docSel&&<>
            <div className="cam">
              {camDone
                ?<div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:12}}>
                  <div style={{fontSize:48}}>✅</div>
                  <div style={{color:"#fff",fontWeight:700,fontSize:15}}>Document captured!</div>
                </div>
                :<><div className="cam-frame"><div className="cc tl"/><div className="cc tr"/><div className="cc bl"/><div className="cc br"/></div>
                <div className="cam-lbl">POSITION {docSel.toUpperCase()} IN FRAME</div></>
              }
            </div>
            {!camDone
              ?<button className="btn btn-blue" onClick={()=>setCamDone(true)}>📸 Capture Document</button>
              :<button className="btn btn-blue" onClick={()=>setStep(3)}>Continue →</button>
            }
          </>}
        </>}

        {step===3&&<>
          <div style={{width:60,height:60,borderRadius:18,background:"rgba(26,115,232,.1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,marginBottom:18}}>🤳</div>
          <div style={{fontFamily:"var(--df)",fontSize:24,fontWeight:800,color:"var(--black)",marginBottom:6}}>Take a selfie</div>
          <p style={{color:"var(--gray)",fontSize:14,marginBottom:16}}>We'll match it with your document photo for safety.</p>
          <div className="cam" style={{height:220}}>
            {selfieDone
              ?<div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:12}}>
                <div style={{fontSize:56}}>🤩</div>
                <div style={{color:"#fff",fontWeight:700}}>Selfie captured!</div>
              </div>
              :<><div style={{width:120,height:150,border:"2px solid rgba(255,255,255,.5)",borderRadius:"50% 50% 50% 50% / 60% 60% 40% 40%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:64}}>😊</div>
              <div className="cam-lbl">ALIGN YOUR FACE · BLINK SLOWLY</div></>
            }
          </div>
          {!selfieDone
            ?<button className="btn btn-blue" onClick={()=>setSelfieDone(true)}>📸 Take Selfie</button>
            :<button className="btn btn-green" onClick={()=>{setUser({name:"Chioma Adeyemi",phone:`${cc} ${phone}`,verified:true});onDone();}}>
              ✅ Complete Verification
            </button>
          }
        </>}
      </div>
    </div>
  );
}

/* SENDER HOME */
function SenderHome({user, offers, notifications, onNav, onShowMatch, setNotifications}) {
  const unread = notifications.filter(n=>!n.read).length;
  const active = offers.find(o=>o.accepted);
  return (
    <div style={{background:"var(--off)",minHeight:"100%"}} className="fade">
      <div className="home-hdr">
        <div className="hdr-top">
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div className="av" onClick={()=>onNav("profile")}>👩🏾</div>
            <div>
              <div style={{color:"rgba(255,255,255,.7)",fontSize:13}}>Good afternoon,</div>
              <div style={{color:"#fff",fontWeight:700,fontSize:15,fontFamily:"var(--df)"}}>{user?.name?.split(" ")[0]||"Chioma"}</div>
            </div>
          </div>
          <button className="bell" onClick={()=>onNav("notifications")}>
            🔔{unread>0&&<div className="bell-dot"/>}
          </button>
        </div>
        <div className="home-title">Where's your package going?</div>
        <div className="srch" onClick={()=>onNav("offers")}>
          <span>🔍</span><span>Search destination city...</span>
        </div>
      </div>
      <div style={{padding:"20px 20px 0"}}>
        <div style={{fontFamily:"var(--df)",fontSize:16,fontWeight:700,marginBottom:12,color:"var(--black)"}}>Popular routes</div>
        <div className="chips">
          {["🏙️ Lagos","🕌 Abuja","🌴 Ibadan","⚓ Port Harcourt","🌾 Kano"].map(c=>(
            <div key={c} className="chip" onClick={()=>onNav("offers")}>{c}</div>
          ))}
        </div>
      </div>
      <div style={{padding:"16px 20px"}}>
        {active
          ?<div className="card" style={{marginBottom:18,borderLeft:"4px solid var(--green)"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
              <div style={{fontFamily:"var(--df)",fontSize:15,fontWeight:700}}>📦 Package #PK-2847</div>
              <span style={{display:"flex",alignItems:"center",gap:5,padding:"5px 10px",background:"rgba(52,168,83,.1)",color:"var(--green)",borderRadius:20,fontSize:11,fontWeight:700}}>
                <span style={{width:7,height:7,borderRadius:"50%",background:"var(--green)",animation:"blink 1.5s infinite",display:"inline-block"}}/>In Transit
              </span>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
              <span style={{fontWeight:700,fontSize:14}}>{active.shortFrom}</span>
              <span style={{color:"var(--blue)",fontSize:18}}>→</span>
              <span style={{fontWeight:700,fontSize:14}}>{active.shortTo}</span>
            </div>
            <div style={{fontSize:13,color:"var(--gray)",marginBottom:14}}>📍 Traveler is 45km away · ETA 2h 15m</div>
            <button className="btn btn-blue" style={{padding:"10px 16px",fontSize:13}} onClick={()=>onNav("tracking")}>Track Live →</button>
          </div>
          :<div className="card" style={{marginBottom:18,background:"linear-gradient(135deg,rgba(26,115,232,.06),rgba(52,168,83,.06))",border:"1.5px dashed rgba(26,115,232,.2)"}}>
            <div style={{fontSize:32,marginBottom:10}}>📤</div>
            <div style={{fontFamily:"var(--df)",fontSize:17,fontWeight:700,marginBottom:6}}>No active deliveries</div>
            <div style={{color:"var(--gray)",fontSize:13,marginBottom:16}}>Accept an offer to get started, or post your own package.</div>
            <button className="btn btn-blue" style={{padding:"12px",fontSize:14}} onClick={()=>onNav("offers")}>Browse Offers</button>
          </div>
        }

        <div style={{fontFamily:"var(--df)",fontSize:16,fontWeight:700,marginBottom:14,color:"var(--black)"}}>Quick actions</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
          {[
            {icon:"📤",label:"Send Package",sub:"Post a new offer",nav:"offers"},
            {icon:"📍",label:"Track Package",sub:"Live location",nav:"tracking"},
            {icon:"💬",label:"Messages",sub:"Chat with travelers",nav:"messages"},
            {icon:"💳",label:"Wallet",sub:fmt(12500)+" balance",nav:"wallet"},
          ].map(a=>(
            <div key={a.label} className="card" style={{cursor:"pointer",padding:"18px"}} onClick={()=>onNav(a.nav)}>
              <div style={{fontSize:26,marginBottom:10}}>{a.icon}</div>
              <div style={{fontWeight:700,fontSize:14,marginBottom:3}}>{a.label}</div>
              <div style={{fontSize:12,color:"var(--gray)"}}>{a.sub}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="tabbar">
        {[["🏠","Home","home"],["📦","Packages","offers"],["💬","Chat","messages"],["💰","Wallet","wallet"],["👤","Profile","profile"]].map(([ic,lb,nav])=>(
          <div key={lb} className={`tab${nav==="home"?" on":""}`} onClick={()=>onNav(nav)}>
            <span className="tab-ic">{ic}</span><span className="tab-lb">{lb}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* OFFERS */
function Offers({offers, onAccept, onChat, onBack}) {
  const [filter, setFilter] = useState("All");
  const [accepting, setAccepting] = useState(null);

  const doAccept = async(offer)=>{
    setAccepting(offer.id);
    await new Promise(r=>setTimeout(r,1200));
    onAccept(offer.id);
    setAccepting(null);
  };

  return (
    <div style={{background:"var(--off)",minHeight:"100%"}} className="slide">
      <div className="topbar">
        <button className="back" onClick={onBack}>←</button>
        <span className="topbar-title">Available Offers</span>
        <span style={{fontSize:13,color:"var(--blue)",fontWeight:600,marginLeft:"auto"}}>{offers.filter(o=>!o.accepted).length} available</span>
      </div>
      <div style={{display:"flex",gap:8,overflowX:"auto",padding:"12px 20px",background:"#fff",borderBottom:"1px solid #f5f5f5",scrollbarWidth:"none"}}>
        {["All","Best Price","Today","Nearby","Urgent"].map(f=>(
          <div key={f} onClick={()=>setFilter(f)} className={`chip`} style={{background:filter===f?"var(--blue)":"",color:filter===f?"#fff":"var(--gray)",borderColor:filter===f?"var(--blue)":"#e5e5e5"}}>
            {f}
          </div>
        ))}
      </div>
      <div style={{padding:"16px 20px"}}>
        {offers.map(o=>(
          <div key={o.id} className="offer-card" style={{opacity:o.accepted?.5:1}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
              <div style={{flex:1}}>
                <div className="offer-cities">
                  {o.shortFrom}<span style={{color:"var(--blue)",fontSize:16}}>→</span>{o.shortTo}
                </div>
                <div style={{fontSize:12,color:"var(--gray)",marginTop:4}}>📅 {o.date}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div className="price-big">{fmt(o.price)}</div>
                <div style={{fontSize:11,color:"var(--gray)"}}>You earn</div>
              </div>
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:14}}>
              <div className="meta-tag">⚖️ {o.weight}</div>
              <div className="meta-tag">{o.type}</div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:10,paddingTop:14,borderTop:"1px solid #f5f5f5"}}>
              <div className="s-av" style={{background:`linear-gradient(135deg,${o.color},${o.color}99)`}}>{o.sender[0]}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,fontSize:14}}>{o.sender}</div>
                <div style={{fontSize:12,color:"var(--gray)"}}>⭐ {o.rating} · {o.count} deliveries</div>
              </div>
              {o.accepted
                ?<button className="btn btn-ghost" style={{width:"auto",padding:"8px 14px",fontSize:13}} onClick={()=>onChat(o)}>💬 Chat</button>
                :<button className="btn btn-blue" style={{width:"auto",padding:"8px 16px",fontSize:13}} onClick={()=>doAccept(o)} disabled={accepting===o.id}>
                  {accepting===o.id?<Spinner/>:"Accept"}
                </button>
              }
            </div>
            {o.accepted&&<div style={{marginTop:10,padding:"8px 12px",background:"rgba(52,168,83,.08)",borderRadius:10,color:"var(--green)",fontSize:12,fontWeight:700}}>✅ Offer accepted!</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* MESSAGES LIST */
function MessagesList({offers, chats, onOpenChat, onBack}) {
  const accepted = offers.filter(o=>o.accepted);
  return (
    <div style={{background:"var(--off)",minHeight:"100%"}} className="slide">
      <div className="topbar"><button className="back" onClick={onBack}>←</button><span className="topbar-title">Messages</span></div>
      <div style={{padding:"16px 20px"}}>
        {accepted.length===0&&<div style={{textAlign:"center",padding:"60px 20px",color:"var(--gray)"}}>
          <div style={{fontSize:48,marginBottom:16}}>💬</div>
          <div style={{fontFamily:"var(--df)",fontSize:18,fontWeight:700,marginBottom:8}}>No messages yet</div>
          <div style={{fontSize:14}}>Accept an offer to start chatting with a traveler.</div>
        </div>}
        {accepted.map(o=>{
          const msgs = chats[o.id]||[];
          const last = msgs[msgs.length-1];
          return (
            <div key={o.id} className="card-sm" style={{display:"flex",alignItems:"center",gap:12,marginBottom:10,cursor:"pointer"}} onClick={()=>onOpenChat(o)}>
              <div className="s-av" style={{width:48,height:48,borderRadius:"50%",fontSize:20,background:`linear-gradient(135deg,${o.color},${o.color}99)`}}>{o.sender[0]}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:700,fontSize:15}}>{o.sender}</div>
                <div style={{fontSize:12,color:"var(--gray)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",marginTop:2}}>
                  {last?last.text:"Start a conversation..."}
                </div>
              </div>
              <div style={{fontSize:11,color:"var(--gray)",flexShrink:0}}>
                {last?last.time:""}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* CHAT */
function Chat({offer, messages, onSend, onBack}) {
  const [text, setText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:"smooth"});},[messages]);

  const send = async()=>{
    const t = text.trim(); if(!t) return;
    onSend(offer.id, {id:Date.now(), text:t, me:true, time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
    setText("");
    setIsTyping(true);
    // Get AI reply
    try{
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:120,
          messages:[{role:"user",content:`You are ${offer.sender}, a package delivery traveler on the Pakket app. You're traveling from ${offer.shortFrom} to ${offer.shortTo}. Reply naturally to this message from the sender (keep it short, 1-2 sentences, conversational, Nigerian English is fine): "${t}"`}]
        })
      });
      const d = await res.json();
      const reply = d.content?.[0]?.text||"Got it! I'll be there.";
      setTimeout(()=>{
        setIsTyping(false);
        onSend(offer.id, {id:Date.now()+1, text:reply, me:false, time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
      }, 600);
    }catch(e){
      setIsTyping(false);
      onSend(offer.id, {id:Date.now()+1, text:"Sure, I'll be in touch!", me:false, time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
    }
  };

  return (
    <div style={{background:"var(--off)",minHeight:"100%",display:"flex",flexDirection:"column"}} className="slide">
      <div className="topbar" style={{borderBottom:"1px solid #f5f5f5"}}>
        <button className="back" onClick={onBack}>←</button>
        <div className="s-av" style={{width:36,height:36,borderRadius:"50%",fontSize:16,background:`linear-gradient(135deg,${offer.color},${offer.color}99)`}}>{offer.sender[0]}</div>
        <div>
          <div style={{fontFamily:"var(--df)",fontSize:15,fontWeight:700}}>{offer.sender}</div>
          <div style={{fontSize:11,color:"var(--green)",fontWeight:600}}>● Online · Traveling to {offer.shortTo}</div>
        </div>
      </div>
      <div style={{flex:1,overflowY:"auto",scrollbarWidth:"none"}}>
        <div style={{padding:"8px 16px",background:"rgba(26,115,232,.05)",textAlign:"center",fontSize:12,color:"var(--gray)",borderBottom:"1px solid #f5f5f5"}}>
          🔒 Messages are secured end-to-end
        </div>
        <div className="chat-body">
          {messages.map(m=>(
            <div key={m.id} style={{alignSelf:m.me?"flex-end":"flex-start",display:"flex",flexDirection:"column",maxWidth:"78%"}}>
              <div className={`msg${m.me?" me":" them"}`}>{m.text}</div>
              <div style={{fontSize:10,color:"var(--gray)",marginTop:3,textAlign:m.me?"right":"left"}}>{m.time}</div>
            </div>
          ))}
          {isTyping&&<div style={{alignSelf:"flex-start",padding:"10px 14px",background:"var(--off)",borderRadius:18,borderBottomLeftRadius:4,fontSize:20,color:"var(--gray)"}}>···</div>}
          <div ref={bottomRef}/>
        </div>
      </div>
      <div className="chat-input-wrap">
        <textarea ref={inputRef} className="chat-inp" rows={1} placeholder="Type a message..." value={text}
          onChange={e=>setText(e.target.value)}
          onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}} />
        <button className="send-btn" onClick={send}>➤</button>
      </div>
    </div>
  );
}

/* TRACKING */
function Tracking({offer, onBack, onNav}) {
  return (
    <div style={{background:"var(--off)",minHeight:"100%"}} className="slide">
      <div style={{position:"relative"}}>
        <div style={{position:"absolute",top:0,left:0,right:0,padding:"44px 16px 14px",zIndex:10,display:"flex",alignItems:"center",gap:12}}>
          <button className="back" style={{background:"rgba(255,255,255,.9)"}} onClick={onBack}>←</button>
          <span style={{fontFamily:"var(--df)",fontSize:18,fontWeight:700,color:"#1a1a2e",textShadow:"0 1px 4px rgba(255,255,255,.8)"}}>Live Tracking</span>
        </div>
        <div className="map-ph">
          <div className="map-grid"/>
          <div className="mroute"/>
          <div className="mdot"><div className="pring"/></div>
        </div>
      </div>
      <div style={{padding:"20px"}}>
        <div className="card" style={{marginBottom:14}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
            <div><div style={{fontSize:13,color:"var(--gray)"}}>Estimated arrival</div>
              <div style={{fontFamily:"var(--df)",fontSize:34,fontWeight:800,color:"var(--black)"}}>2h 15m</div></div>
            <div style={{textAlign:"right"}}><div style={{fontSize:13,color:"var(--gray)"}}>Distance left</div>
              <div style={{fontFamily:"var(--df)",fontSize:22,fontWeight:700,color:"var(--black)"}}>87 km</div></div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:12,padding:"12px 14px",background:"rgba(26,115,232,.06)",borderRadius:12}}>
            <div style={{width:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,var(--blue),var(--green))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>👨🏾</div>
            <div style={{flex:1}}>
              <div style={{fontWeight:700,fontSize:14}}>{offer?.sender||"Mr. Anthony Obi"}</div>
              <div style={{fontSize:12,color:"var(--gray)"}}>Enroute via Lagos–Ibadan Expressway</div>
            </div>
            <button className="btn btn-blue" style={{width:"auto",padding:"8px 14px",fontSize:13}} onClick={()=>onNav("messages")}>💬</button>
          </div>
        </div>
        <div className="card" style={{marginBottom:14}}>
          <div style={{fontFamily:"var(--df)",fontSize:16,fontWeight:700,marginBottom:16}}>Delivery progress</div>
          <div className="step-line">
            {[{l:"Package picked up",s:"12:30 PM · Ikeja, Lagos",st:"done"},
              {l:"In transit",s:"Near Sagamu Interchange",st:"act"},
              {l:"Arriving at destination",s:"Estimated 3:45 PM",st:""},
              {l:"Delivered",s:"Pending",st:""}].map((step,i)=>(
              <div key={i} className="sitem">
                <div className={`sdot${step.st?" "+step.st:""}`}/>
                <div>
                  <div style={{fontSize:14,fontWeight:600,color:step.st?"var(--black)":"var(--gray)"}}>{step.l}</div>
                  <div style={{fontSize:12,color:"var(--gray)",marginTop:2}}>{step.s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <button className="btn btn-red" onClick={()=>{}}>🚨 Contact Support</button>
      </div>
    </div>
  );
}

/* WALLET */
function Wallet({balance, transactions, onAddMoney, onWithdraw, onBack}) {
  const [modal, setModal] = useState(null); // "add" | "withdraw"
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [bankDetails, setBankDetails] = useState({bank:"GTBank",acct:"0123456789",name:"Chioma Adeyemi"});

  const numPress = (v)=>{
    if(v==="DEL"){setAmount(a=>a.slice(0,-1));return;}
    if(v==="."&&amount.includes(".")) return;
    if(amount.length>=10) return;
    setAmount(a=>a+v);
  };

  const doAction = async()=>{
    if(!amount||Number(amount)<=0) return;
    setLoading(true);
    await new Promise(r=>setTimeout(r,1500));
    if(modal==="add") onAddMoney(Number(amount));
    else onWithdraw(Number(amount));
    setLoading(false);
    setModal(null);
    setAmount("");
  };

  return (
    <div style={{background:"var(--off)",minHeight:"100%"}} className="slide">
      <div className="wal-hdr">
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
          <button className="back" style={{background:"rgba(255,255,255,.15)",color:"#fff"}} onClick={onBack}>←</button>
          <span style={{color:"rgba(255,255,255,.6)",fontSize:13,alignSelf:"center"}}>Pakket Wallet</span>
        </div>
        <div style={{color:"rgba(255,255,255,.6)",fontSize:13,marginTop:4}}>Available balance</div>
        <div className="bal">{fmt(balance)}</div>
        <div className="wal-acts">
          <button className="wal-btn" style={{background:"var(--green)",color:"#fff"}} onClick={()=>{setAmount("");setModal("add");}}>⬆️ Add Money</button>
          <button className="wal-btn" style={{background:"rgba(255,255,255,.12)",color:"#fff"}} onClick={()=>{setAmount("");setModal("withdraw");}}>⬇️ Withdraw</button>
        </div>
      </div>
      <div style={{padding:"20px"}}>
        <div style={{display:"flex",gap:12,marginBottom:20}}>
          {[{ic:"🏦",lb:"Bank Details",bg:"rgba(52,168,83,.1)"},
            {ic:"📊",lb:"Analytics",bg:"rgba(26,115,232,.1)"}].map(a=>(
            <div key={a.lb} className="card-sm" style={{flex:1,textAlign:"center",cursor:"pointer"}}>
              <div style={{fontSize:24,marginBottom:6}}>{a.ic}</div>
              <div style={{fontSize:13,fontWeight:600}}>{a.lb}</div>
            </div>
          ))}
        </div>
        <div style={{fontFamily:"var(--df)",fontSize:17,fontWeight:700,marginBottom:14}}>Recent Transactions</div>
        {transactions.map(tx=>(
          <div key={tx.id} className="tx-item">
            <div className="tx-ic" style={{background:tx.type==="credit"?"rgba(52,168,83,.1)":"rgba(234,67,53,.08)"}}>{tx.icon}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:14,fontWeight:600}}>{tx.label}</div>
              <div style={{fontSize:12,color:"var(--gray)",marginTop:2}}>{tx.date}</div>
            </div>
            <div className="tx-amt" style={{color:tx.type==="credit"?"var(--green)":"var(--red)"}}>
              {tx.type==="credit"?"+":"-"}{fmt(tx.amount)}
            </div>
          </div>
        ))}
      </div>

      {modal&&<div className="overlay" onClick={()=>setModal(null)}>
        <div className="amt-modal" onClick={e=>e.stopPropagation()}>
          <div className="handle"/>
          <div style={{fontFamily:"var(--df)",fontSize:22,fontWeight:800,marginBottom:4}}>{modal==="add"?"Add Money":"Withdraw Funds"}</div>
          {modal==="withdraw"&&<div style={{fontSize:13,color:"var(--gray)",marginBottom:4}}>To: {bankDetails.bank} •••• {bankDetails.acct.slice(-4)}</div>}
          <div className="amt-display">₦{amount||"0"}</div>
          <div style={{display:"flex",gap:8,marginBottom:12}}>
            {[1000,2000,5000,10000].map(a=>(
              <div key={a} className="chip" style={{flex:1,textAlign:"center"}} onClick={()=>setAmount(String(a))}>{fmt(a)}</div>
            ))}
          </div>
          <div className="num-pad">
            {["1","2","3","4","5","6","7","8","9",".","0","DEL"].map(k=>(
              <button key={k} className="num-key" onClick={()=>numPress(k)}>{k==="DEL"?"⌫":k}</button>
            ))}
          </div>
          <button className="btn btn-blue" disabled={!amount||Number(amount)<=0||loading} onClick={doAction}>
            {loading?<Spinner/>:modal==="add"?`Add ${amount?fmt(Number(amount)):"Amount"}`:`Withdraw ${amount?fmt(Number(amount)):""}`}
          </button>
        </div>
      </div>}
    </div>
  );
}

/* NOTIFICATIONS */
function Notifications({notifications, onMark, onBack}) {
  return (
    <div style={{background:"var(--off)",minHeight:"100%"}} className="slide">
      <div className="topbar">
        <button className="back" onClick={onBack}>←</button>
        <span className="topbar-title">Notifications</span>
        <span style={{marginLeft:"auto",fontSize:13,color:"var(--blue)",fontWeight:600,cursor:"pointer"}} onClick={()=>onMark("all")}>Mark all read</span>
      </div>
      <div style={{background:"#fff"}}>
        {notifications.length===0&&<div style={{textAlign:"center",padding:"60px 20px",color:"var(--gray)"}}>
          <div style={{fontSize:48,marginBottom:12}}>🔔</div>
          <div style={{fontFamily:"var(--df)",fontSize:17,fontWeight:700}}>All caught up!</div>
        </div>}
        {notifications.map(n=>(
          <div key={n.id} className={`notif-item${n.read?"":" unread"}`} onClick={()=>onMark(n.id)}>
            <div className={`notif-dot-ind${n.read?" read":""}`}/>
            <div className="ni-ic" style={{background:n.bg}}>{n.icon}</div>
            <div style={{flex:1}}>
              <div className="ni-title">{n.title}</div>
              <div className="ni-body">{n.body}</div>
              <div className="ni-time">{n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* PROFILE */
function Profile({user, onNav, onBack}) {
  return (
    <div style={{background:"var(--off)",minHeight:"100%"}} className="slide">
      <div className="prof-hdr">
        <div style={{position:"absolute",top:44,right:20}}>
          <button style={{background:"rgba(255,255,255,.18)",border:"none",padding:"7px 14px",borderRadius:10,color:"#fff",cursor:"pointer",fontSize:12,fontWeight:700}}>Edit Profile</button>
        </div>
        <div className="prof-photo">👩🏾</div>
        <div className="prof-name">{user?.name||"Chioma Adeyemi"}</div>
        <div className="vbadge">✅ Fully Verified</div>
      </div>
      <div className="stats-row">
        {[["23","Deliveries"],["4.9","Rating"],["98%","Response"]].map(([v,l])=>(
          <div key={l} className="stat"><div className="stat-v">{v}</div><div className="stat-l">{l}</div></div>
        ))}
      </div>
      <div style={{padding:"24px 20px 8px"}}>
        <div className="slist">
          {[["🪪","rgba(26,115,232,.1)","Verification Center"],["💳","rgba(52,168,83,.1)","Wallet & Earnings",()=>onNav("wallet")],
            ["🔔","rgba(251,139,36,.1)","Notifications",()=>onNav("notifications")],
            ["⚙️","rgba(102,102,102,.1)","Settings",()=>onNav("settings")]].map(([ic,bg,lb,action])=>(
            <div key={lb} className="si" onClick={action}>
              <div className="si-ic" style={{background:bg}}>{ic}</div>
              <span className="si-text">{lb}</span>
              <span style={{color:"#ccc",fontSize:20}}>›</span>
            </div>
          ))}
        </div>
        <div className="slist">
          {[["❓","rgba(26,115,232,.1)","Help Center"],["📄","rgba(102,102,102,.1)","Terms & Privacy"],
            ["🚪","rgba(234,67,53,.08)","Sign Out"]].map(([ic,bg,lb])=>(
            <div key={lb} className="si">
              <div className="si-ic" style={{background:bg}}>{ic}</div>
              <span className="si-text" style={{color:lb==="Sign Out"?"var(--red)":"var(--black)"}}>{lb}</span>
              <span style={{color:"#ccc",fontSize:20}}>›</span>
            </div>
          ))}
        </div>
      </div>
      <div className="tabbar">
        {[["🏠","Home","home"],["📦","Packages","offers"],["💬","Chat","messages"],["💰","Wallet","wallet"],["👤","Profile","profile"]].map(([ic,lb,nav])=>(
          <div key={lb} className={`tab${nav==="profile"?" on":""}`} onClick={()=>onNav(nav)}>
            <span className="tab-ic">{ic}</span><span className="tab-lb">{lb}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* SETTINGS */
function Settings({settings, onToggle, onBack, showToast}) {
  const sections = [
    {title:"Notifications", items:[
      {key:"push",label:"Push Notifications",sub:"Alerts on your device"},
      {key:"email",label:"Email Notifications",sub:"Updates to your email"},
      {key:"sms",label:"SMS Alerts",sub:"Text messages for key actions"},
    ]},
    {title:"Alerts", items:[
      {key:"matchAlerts",label:"Match Alerts",sub:"When a traveler accepts your offer"},
      {key:"deliveryUpdates",label:"Delivery Updates",sub:"Status changes and ETAs"},
      {key:"promos",label:"Promotions",sub:"Deals and platform news"},
    ]},
    {title:"Privacy & Safety", items:[
      {key:"locationTracking",label:"Location Tracking",sub:"Share live location during trips"},
      {key:"shareTrip",label:"Share Trip with Contact",sub:"Auto-share with your emergency contact"},
    ]},
    {title:"Security", items:[
      {key:"twoFactor",label:"Two-Factor Authentication",sub:"Extra login security"},
      {key:"biometric",label:"Biometric Login",sub:"Face ID / Fingerprint"},
    ]},
  ];

  return (
    <div style={{background:"var(--off)",minHeight:"100%"}} className="slide">
      <div className="topbar"><button className="back" onClick={onBack}>←</button><span className="topbar-title">Settings</span></div>
      <div style={{padding:"12px 20px 40px"}}>
        {sections.map(sec=>(
          <div key={sec.title} style={{marginBottom:20}}>
            <div style={{fontFamily:"var(--df)",fontSize:14,fontWeight:700,color:"var(--gray)",textTransform:"uppercase",letterSpacing:.5,marginBottom:8,paddingLeft:4}}>{sec.title}</div>
            <div className="slist">
              {sec.items.map(item=>(
                <div key={item.key} className="toggle-wrap">
                  <div style={{flex:1}}>
                    <div style={{fontSize:14,fontWeight:600,color:"var(--black)"}}>{item.label}</div>
                    <div style={{fontSize:12,color:"var(--gray)",marginTop:2}}>{item.sub}</div>
                  </div>
                  <Toggle on={settings[item.key]} onToggle={()=>{onToggle(item.key);showToast(`${item.label} ${settings[item.key]?"disabled":"enabled"}`);}} />
                </div>
              ))}
            </div>
          </div>
        ))}
        <div style={{marginBottom:20}}>
          <div style={{fontFamily:"var(--df)",fontSize:14,fontWeight:700,color:"var(--gray)",textTransform:"uppercase",letterSpacing:.5,marginBottom:8,paddingLeft:4}}>Account</div>
          <div className="slist">
            {[{lb:"Change Phone Number",ic:"📱"},{lb:"Change Email",ic:"✉️"},{lb:"Change Password",ic:"🔑"},
              {lb:"Delete Account",ic:"🗑️",red:true}].map(a=>(
              <div key={a.lb} className="si" onClick={()=>showToast(`${a.lb} — coming soon`)}>
                <div style={{width:32,fontSize:18}}>{a.ic}</div>
                <span className="si-text" style={{color:a.red?"var(--red)":"var(--black)"}}>{a.lb}</span>
                <span style={{color:"#ccc",fontSize:20}}>›</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN APP
───────────────────────────────────────────── */
const NAV_SCREENS = [
  {id:"splash",label:"Splash",icon:"🚀",group:"Onboarding"},
  {id:"role",label:"Role Select",icon:"🎭",group:"Onboarding"},
  {id:"verify",label:"Phone Verify",icon:"🔐",group:"Onboarding"},
  {id:"home",label:"Sender Home",icon:"🏠",group:"Main"},
  {id:"offers",label:"Offers",icon:"📦",group:"Main"},
  {id:"messages",label:"Messages",icon:"💬",group:"Main"},
  {id:"tracking",label:"Tracking",icon:"📍",group:"Main"},
  {id:"wallet",label:"Wallet",icon:"💰",group:"Main"},
  {id:"notifications",label:"Notifications",icon:"🔔",group:"Main"},
  {id:"profile",label:"Profile",icon:"👤",group:"Main"},
  {id:"settings",label:"Settings",icon:"⚙️",group:"Main"},
];

export default function App() {
  const [screen, setScreen] = useState("splash");
  const [user, setUser] = useState(null);
  const [offers, setOffers] = useState(INITIAL_OFFERS);
  const [transactions, setTransactions] = useState(INITIAL_TXS);
  const [balance, setBalance] = useState(12500);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFS);
  const [settings, setSettings] = useState(SETTINGS_INIT);
  const [chats, setChats] = useState(CHAT_INIT);
  const [chatOffer, setChatOffer] = useState(null);
  const [showMatch, setShowMatch] = useState(false);
  const [toast, setToast] = useState(null);
  const [liveNotif, setLiveNotif] = useState(null);
  const toastTimer = useRef(null);
  const notifTimer = useRef(null);

  const showToast = useCallback((msg)=>{
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(()=>setToast(null),3000);
  },[]);

  const pushNotif = useCallback((notif)=>{
    setNotifications(n=>[{...notif,id:Date.now(),read:false,time:"Just now"},...n]);
    setLiveNotif(notif);
    clearTimeout(notifTimer.current);
    notifTimer.current = setTimeout(()=>setLiveNotif(null),4000);
  },[]);

  const acceptOffer = useCallback((id)=>{
    setOffers(os=>os.map(o=>o.id===id?{...o,accepted:true}:o));
    showToast("✅ Offer accepted!");
    pushNotif({icon:"🎉",bg:"rgba(26,115,232,.1)",title:"Offer Accepted!",body:`You're now carrying a package to ${offers.find(o=>o.id===id)?.shortTo}`});
    if(settings.deliveryUpdates) setTimeout(()=>pushNotif({icon:"📦",bg:"rgba(26,115,232,.1)",title:"Package Pickup Reminder",body:"Coordinate with sender for pickup time"}),5000);
  },[offers, settings, showToast, pushNotif]);

  const sendMsg = useCallback((offerId, msg)=>{
    setChats(c=>({...c,[offerId]:[...(c[offerId]||[]),msg]}));
  },[]);

  const addMoney = useCallback((amt)=>{
    setBalance(b=>b+amt);
    setTransactions(t=>[{id:Date.now(),icon:"⬆️",label:"Money added to wallet",date:"Just now",amount:amt,type:"credit"},...t]);
    showToast(`✅ ${fmt(amt)} added!`);
    pushNotif({icon:"💳",bg:"rgba(52,168,83,.1)",title:"Wallet Funded",body:`${fmt(amt)} added successfully`});
  },[showToast, pushNotif]);

  const withdraw = useCallback((amt)=>{
    if(amt>balance){showToast("❌ Insufficient balance");return;}
    setBalance(b=>b-amt);
    setTransactions(t=>[{id:Date.now(),icon:"🏦",label:"Withdrawal to GTBank",date:"Just now",amount:amt,type:"debit"},...t]);
    showToast(`✅ ${fmt(amt)} withdrawn!`);
    pushNotif({icon:"✅",bg:"rgba(52,168,83,.1)",title:"Withdrawal Successful",body:`${fmt(amt)} sent to GTBank •••• 4521`});
  },[balance, showToast, pushNotif]);

  const markNotif = useCallback((id)=>{
    if(id==="all") setNotifications(n=>n.map(x=>({...x,read:true})));
    else setNotifications(n=>n.map(x=>x.id===id?{...x,read:true}:x));
  },[]);

  const toggleSetting = useCallback((key)=>{
    setSettings(s=>({...s,[key]:!s[key]}));
  },[]);

  const nav = useCallback((s)=>{
    if(s==="home") setScreen("home");
    else if(s==="messages"){ setScreen("messages"); setChatOffer(null); }
    else setScreen(s);
  },[]);

  const openChat = useCallback((offer)=>{ setChatOffer(offer); setScreen("chat"); },[]);

  const acceptedOffer = offers.find(o=>o.accepted);

  const renderScreen = ()=>{
    switch(screen){
      case "splash": return <Splash onNext={()=>setScreen("role")}/>;
      case "role": return <RoleSelect onNext={()=>setScreen("verify")}/>;
      case "verify": return <VerifyFlow onDone={()=>setScreen("home")} setUser={setUser}/>;
      case "home": return <SenderHome user={user} offers={offers} notifications={notifications} onNav={nav} onShowMatch={()=>setShowMatch(true)} setNotifications={setNotifications}/>;
      case "offers": return <Offers offers={offers} onAccept={acceptOffer} onChat={openChat} onBack={()=>nav("home")}/>;
      case "messages": return <MessagesList offers={offers} chats={chats} onOpenChat={openChat} onBack={()=>nav("home")}/>;
      case "chat": return chatOffer?<Chat offer={chatOffer} messages={chats[chatOffer.id]||[]} onSend={sendMsg} onBack={()=>setScreen("messages")}/>:null;
      case "tracking": return <Tracking offer={acceptedOffer} onBack={()=>nav("home")} onNav={nav}/>;
      case "wallet": return <Wallet balance={balance} transactions={transactions} onAddMoney={addMoney} onWithdraw={withdraw} onBack={()=>nav("home")}/>;
      case "notifications": return <Notifications notifications={notifications} onMark={markNotif} onBack={()=>nav("home")}/>;
      case "profile": return <Profile user={user} onNav={nav} onBack={()=>nav("home")}/>;
      case "settings": return <Settings settings={settings} onToggle={toggleSetting} onBack={()=>nav("profile")} showToast={showToast}/>;
      default: return <Splash onNext={()=>setScreen("role")}/>;
    }
  };

  const groups = ["Onboarding","Main"];
  return (
    <>
      <style>{CSS}</style>
      <div className="wrap">
        <div className="phone">
          <div className="notch"/>
          <div className="screen">
            {renderScreen()}
            {showMatch&&<div className="overlay" onClick={()=>setShowMatch(false)}>
              <Confetti/>
              <div className="sheet" onClick={e=>e.stopPropagation()}>
                <div className="handle"/>
                <div style={{textAlign:"center",fontSize:52,marginBottom:6}}>🎉</div>
                <div style={{fontFamily:"var(--df)",fontSize:26,fontWeight:800,textAlign:"center",marginBottom:4}}>Match Found!</div>
                <div style={{textAlign:"center",color:"var(--gray)",fontSize:14,marginBottom:20}}>A traveler wants to carry your package</div>
                <div style={{background:"var(--off)",borderRadius:20,padding:20,display:"flex",alignItems:"center",gap:14,marginBottom:18}}>
                  <div style={{width:60,height:60,borderRadius:"50%",background:"linear-gradient(135deg,var(--blue),var(--green))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,border:"3px solid #fff",boxShadow:"0 4px 16px rgba(26,115,232,.25)"}}>👨🏾</div>
                  <div style={{flex:1}}>
                    <div style={{fontFamily:"var(--df)",fontSize:18,fontWeight:700}}>Mr. Anthony Obi</div>
                    <div style={{fontSize:12,color:"var(--gray)",marginTop:3}}>✅ Fully Verified · 23 deliveries</div>
                    <div style={{color:"var(--amber)",fontSize:13,marginTop:2}}>★★★★★ <span style={{color:"var(--gray)",fontSize:11}}>4.9</span></div>
                  </div>
                </div>
                <div style={{background:"rgba(52,168,83,.08)",borderRadius:12,padding:"12px 16px",marginBottom:18,border:"1px solid rgba(52,168,83,.2)"}}>
                  <div style={{fontSize:12,color:"var(--gray)",marginBottom:4}}>Message preview</div>
                  <div style={{fontSize:14}}>💬 "Hi! I'll be in Ikeja at 3pm tomorrow. Happy to carry your package!"</div>
                </div>
                <div style={{display:"flex",gap:10}}>
                  <button className="btn btn-ghost" style={{flex:1}} onClick={()=>setShowMatch(false)}>View on Map</button>
                  <button className="btn btn-blue" style={{flex:1}} onClick={()=>{setShowMatch(false);nav("messages");}}>💬 Message</button>
                </div>
              </div>
            </div>}
            {liveNotif&&<div className="notif-banner">
              <div className="notif-icon" style={{background:liveNotif.bg}}>{liveNotif.icon}</div>
              <div className="notif-text">
                <div className="notif-title">{liveNotif.title}</div>
                <div className="notif-body">{liveNotif.body}</div>
              </div>
              <button style={{background:"none",border:"none",color:"rgba(255,255,255,.5)",cursor:"pointer",fontSize:18}} onClick={()=>setLiveNotif(null)}>×</button>
            </div>}
            {toast&&<Toast msg={toast}/>}
          </div>
        </div>

        <div className="sidebar">
          <div className="sb-title">Pakket</div>
          <p className="sb-sub">Fully interactive prototype. Phone verify, AI-powered chat, accept offers, wallet, notifications — all functional.</p>
          {groups.map(g=>(
            <div key={g}>
              <div className="nav-grp-lbl">{g}</div>
              {NAV_SCREENS.filter(s=>s.group===g).map(s=>(
                <button key={s.id} className={`nav-btn${screen===s.id?" on":""}`} onClick={()=>{
                  if(s.id==="chat"&&!chatOffer) return;
                  setShowMatch(false); setScreen(s.id);
                }}>
                  <span>{s.icon}</span>{s.label}
                </button>
              ))}
            </div>
          ))}
          <div style={{marginTop:20,color:"rgba(255,255,255,.3)",fontSize:10,textTransform:"uppercase",letterSpacing:1,marginBottom:10}}>Live Features</div>
          {[["🔐","Real OTP via Claude API","Phone verification"],
            ["🤖","AI Chat Replies","Messages screen"],
            ["💳","Live Wallet Math","Add/withdraw money"],
            ["🔔","Live Notifications","Accept offers to trigger"],
            ["⚙️","Persistent Settings","Toggle all options"],
          ].map(([ic,lb,sub])=>(
            <div key={lb} className="feat">
              <span className="feat-ic">{ic}</span>
              <div><div className="feat-lb">{lb}</div><div style={{fontSize:10,opacity:.5,marginTop:1}}>{sub}</div></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}


