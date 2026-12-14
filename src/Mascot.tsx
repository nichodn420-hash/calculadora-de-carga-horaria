import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { MessageCircle, X } from 'lucide-react';
import sprite from './assets/mascote.png';
import runCycle from './assets/mascote-correndo.png';

export function Mascot({ resultTime, dayOffset }: { resultTime: string | null; dayOffset: number }) {
  const [tipOpen, setTipOpen] = useState(false);
  const dockRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLSpanElement>(null);
  const runnerRef = useRef<HTMLSpanElement>(null);
  let tip = 'Você pode digitar 0640 para preencher 06:40.';
  if (dayOffset !== 0) tip = 'A entrada e a saída caem em dias diferentes. Confira a indicação abaixo do horário.';

  useEffect(() => {
    const dock = dockRef.current;
    const stage = stageRef.current;
    const runner = runnerRef.current;
    if (!dock || !stage || !runner) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cursorGap = 58;
    const runnerRadius = 46;
    const speed = 360;
    const position = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let frame = 0;
    let lastFrame = 0;

    const stopFollowing = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      runner.hidden = true;
      runner.classList.remove('is-running');
      dock.classList.remove('is-following');
    };

    const step = (now: number) => {
      frame = 0;
      const dx = target.x - position.x;
      const dy = target.y - position.y;
      const distance = Math.hypot(dx, dy);

      if (distance <= cursorGap + 0.5) {
        runner.classList.remove('is-running');
        return;
      }

      const seconds = Math.max(0, Math.min(now - lastFrame, 40)) / 1000;
      const move = Math.min(distance - cursorGap, speed * seconds);
      position.x += dx / distance * move;
      position.y += dy / distance * move;
      if (Math.abs(dx) > 4) runner.dataset.facing = dx < 0 ? 'left' : 'right';
      runner.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`;
      runner.classList.add('is-running');
      lastFrame = now;
      frame = requestAnimationFrame(step);
    };

    const follow = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
      if (event.target instanceof Node && dock.contains(event.target)) {
        stopFollowing();
        return;
      }

      target.x = Math.min(window.innerWidth - runnerRadius, Math.max(runnerRadius, event.clientX));
      target.y = Math.min(window.innerHeight - runnerRadius, Math.max(runnerRadius, event.clientY));
      if (runner.hidden) {
        const origin = stage.getBoundingClientRect();
        position.x = Math.min(window.innerWidth - runnerRadius, Math.max(runnerRadius, origin.left + origin.width / 2));
        position.y = Math.min(window.innerHeight - runnerRadius, Math.max(runnerRadius, origin.top + origin.height / 2));
        runner.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`;
        runner.hidden = false;
        dock.classList.add('is-following');
      }
      if (frame === 0) {
        lastFrame = performance.now();
        frame = requestAnimationFrame(step);
      }
    };

    document.addEventListener('pointermove', follow, { passive: true });
    document.documentElement.addEventListener('pointerleave', stopFollowing);
    window.addEventListener('blur', stopFollowing);
    window.addEventListener('resize', stopFollowing);
    reducedMotion.addEventListener('change', stopFollowing);
    dock.addEventListener('focusin', stopFollowing);
    return () => {
      document.removeEventListener('pointermove', follow);
      document.documentElement.removeEventListener('pointerleave', stopFollowing);
      window.removeEventListener('blur', stopFollowing);
      window.removeEventListener('resize', stopFollowing);
      reducedMotion.removeEventListener('change', stopFollowing);
      dock.removeEventListener('focusin', stopFollowing);
      stopFollowing();
    };
  }, []);

  return (
    <aside className="mascot" ref={dockRef} aria-label="Personagem da calculadora">
      <button
        className="mascot-button"
        type="button"
        aria-label={tipOpen ? 'Fechar dica da calculadora' : 'Mostrar dica da calculadora'}
        aria-expanded={tipOpen}
        aria-controls="mascot-tip"
        onClick={() => setTipOpen((open) => !open)}
      >
        <span className="mascot-bubble" aria-hidden="true">
          {tipOpen ? <X size={14} /> : <MessageCircle size={15} />}
          {tipOpen ? 'Fechar dica' : 'Quer uma dica?'}
        </span>
        <span className="mascot-stage" ref={stageRef} aria-hidden="true">
          <img
            key={`${dayOffset}-${resultTime}-${tipOpen}`}
            className={resultTime || tipOpen ? 'mascot-sprite mascot-reacting' : 'mascot-sprite'}
            src={sprite}
            width="329"
            height="480"
            alt=""
          />
        </span>
      </button>
      <p className="mascot-tip" id="mascot-tip" hidden={!tipOpen} aria-live="polite">{tip}</p>
      <span className="mascot-runner" ref={runnerRef} hidden aria-hidden="true">
        <img className="runner-resting" src={sprite} width="329" height="480" alt="" />
        <span className="runner-cycle" style={{ '--run-cycle': `url(${runCycle})` } as CSSProperties} />
      </span>
    </aside>
  );
}
