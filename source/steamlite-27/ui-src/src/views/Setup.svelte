<script>
  import { S, api, loadLibrary, loadLook, refreshAccounts } from '../lib/state.svelte.js';
  import { still } from '../lib/motion.js';
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import SteamLogin from '../parts/SteamLogin.svelte';
  import Icon from '../parts/Icon.svelte';

  const migrate = $derived(S.signedIn && S.migrate);
  const enter = () => still() ? { duration: 0 } : { y: 12, duration: 420, easing: cubicOut };
  async function done() {
    const b = await api('app:boot');
    S.signedIn = true; S.migrate = false; S.steamId = b.steamId; S.settings = b.settings;
    loadLibrary(); refreshAccounts();
    loadLook().then(() => { if (S.me && S.me.linked && !S.me.prompted) S.onboard = true; });
  }
  const skip = () => { S.migrate = false; };
</script>

<div class="scene" aria-hidden="true">
  <div class="halo"></div>
  <svg class="waves" viewBox="0 0 1400 800" preserveAspectRatio="xMidYMid slice" fill="none">
    {#each Array(32) as _, i}
      <path d={'M-80 ' + (470+i*6) + ' C320 ' + (100+i*6) + ' 620 ' + (780+i*2) + ' 1020 ' + (300+i*7) + ' S1350 ' + (120+i*5) + ' 1500 ' + (60+i*8)} />
    {/each}
  </svg>
</div>

<div class="setup-wrap">
  <div class="panel" in:fly={enter()}>
    <aside class="brand">
      <svg class="brand-waves" viewBox="0 0 420 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">
        {#each Array(27) as _, i}
          <path d={'M-60 ' + (310+i*6) + ' C55 ' + (120+i*7) + ' 205 ' + (400+i*4) + ' 475 ' + (50+i*8)} />
        {/each}
      </svg>
      <div class="wordmark"><span class="mark"><img src="/icon.png" alt="" draggable="false" /></span><b>Haze</b></div>
      <div class="brand-copy">
        <span class="line"></span>
        <h2>Your library,<br />in focus.</h2>
        <p>Games, play time and friends in one place.</p>
      </div>
    </aside>
    <section class="form" aria-labelledby="setup-title">
      <div class="intro">
        <div class="eyebrow"><span></span>{migrate ? 'Account upgrade' : 'Welcome to Haze'}</div>
        <h1 id="setup-title">Sign in with Steam</h1>
        <p>{migrate ? 'Reconnect your Steam account once to keep using Haze. Your library, favorites, collections and play time will stay.' : 'Connect your Steam account to bring your games and play time into Haze.'}</p>
      </div>
      <SteamLogin allowSkip={migrate} hidePrivacy onDone={done} onSkip={skip} />
      <div class="privacy"><Icon name="lock" size={17} /><span>Steam handles your sign-in securely in your browser. Haze never sees your password.</span></div>
    </section>
  </div>
</div>

<style>
  .scene { position: fixed; inset: 0; overflow: hidden; pointer-events: none; background: #101317; }
  .halo { position: absolute; inset: 0; background: radial-gradient(ellipse at 26% 32%, #354251 0%, #202933 27%, transparent 65%), radial-gradient(ellipse at 85% 90%, #222b36, transparent 48%); }
  .waves { position: absolute; width: 100%; height: 100%; opacity: .28; stroke: #8cabc9; stroke-width: .7; mask-image: linear-gradient(110deg, #000, transparent 83%); }
  .setup-wrap { position: relative; z-index: 1; width: 100%; height: 100%; min-height: 0; display: grid; align-content: safe center; justify-items: center; padding: 76px 24px 24px; overflow: auto; }
  .panel { width: min(850px, 100%); display: grid; grid-template-columns: .9fr 1fr; border: 1px solid #ffffff20; border-radius: 26px; overflow: hidden; background: #1a1c21; box-shadow: 0 28px 85px #0008, 0 1px 0 #ffffff0d inset; }
  .brand { position: relative; isolation: isolate; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; min-height: 416px; padding: 32px; background: radial-gradient(ellipse at 25% 13%, #414e60, transparent 62%), linear-gradient(150deg, #28313d, #171e27); border-right: 1px solid #ffffff15; }
  .brand-waves { position: absolute; z-index: -1; inset: 0; width: 100%; height: 100%; stroke: #b5cbe7; opacity: .30; stroke-width: .8; mask-image: linear-gradient(180deg, transparent 6%, #000 42%, #000 75%, transparent); }
  .wordmark { display: flex; gap: 12px; align-items: center; font-size: 26px; letter-spacing: -.055em; }
  .mark { width: 48px; height: 48px; display: grid; place-items: center; }
  .mark img { width: 100%; height: 100%; object-fit: contain; }
  .brand-copy { position: relative; padding-top: 120px; }
  .line { display: block; width: 32px; height: 2px; border-radius: 2px; background: #b8c8d9; margin-bottom: 16px; }
  h2 { font-size: clamp(32px, 4vw, 44px); line-height: 1.03; letter-spacing: -.055em; font-weight: 650; }
  .brand-copy p { margin-top: 13px; color: #bdc9d7; font-size: 14px; }
  .form { padding: 40px 36px; display: flex; flex-direction: column; justify-content: center; gap: 24px; min-width: 0; }
  .eyebrow { display: flex; align-items: center; gap: 9px; color: #aebfd1; font-size: 12px; font-weight: 650; letter-spacing: .035em; }
  .eyebrow span { width: 7px; height: 7px; border-radius: 50%; background: #a9c5e0; box-shadow: 0 0 0 4px #a9c5e018; }
  h1 { margin: 10px 0 8px; font-size: clamp(26px, 3.2vw, 34px); line-height: 1.15; letter-spacing: -.045em; font-weight: 700; }
  .intro p { color: var(--muted); line-height: 1.6; }
  .privacy { display: flex; align-items: flex-start; gap: 10px; padding-top: 17px; border-top: 1px solid var(--line2); color: var(--muted); font-size: 12px; line-height: 1.5; }
  .privacy :global(svg) { flex: none; color: #aebfd1; margin-top: 1px; }
  @media (max-width: 690px) {
    .panel { grid-template-columns: 1fr; max-width: 430px; }
    .brand { min-height: 0; padding: 14px 22px; border-right: 0; border-bottom: 1px solid var(--line); }
    .brand-copy { display: none; }
    .mark { width: 36px; height: 36px; }
    .wordmark { font-size: 22px; }
    .form { padding: 24px; gap: 18px; }
    .setup-wrap { padding: 64px 14px 14px; }
  }
  @media (max-height: 510px) { .setup-wrap { padding-top: 48px; } .form { padding-block: 22px; gap: 14px; } }
  @media (min-width: 691px) and (max-height: 510px) { .brand { min-height: 280px; } }
</style>
