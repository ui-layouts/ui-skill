import { createRoot } from 'react-dom/client';
import { Toast, Tooltip } from '@base-ui/react';
import { actions, blocks } from './controls';
import { display, navigation, overlays, ToastStack } from './patterns';
import { effects } from './effects';
import './theme.css';
import './lab.css';
import './effects.css';

const [buttons, ...otherActions] = actions;
const [login, ...inputBlocks] = blocks;
const featured = [login, buttons, ...inputBlocks];
const components = [...otherActions, ...navigation, ...overlays, ...display];

function BentoGrid({ label, items }) {
  return (
    <section className="bento-grid" aria-label={label}>
      {items.map(({ name, Demo, size = 'sample' }) => (
        <article
          key={name}
          id={name.toLowerCase().replaceAll(' ', '-')}
          className={`bento-card bento-${size} highlight-edge`}
          aria-label={name}
        >
          <Demo />
        </article>
      ))}
    </section>
  );
}

createRoot(document.getElementById('root')).render(
  <Toast.Provider timeout={3600}>
    <Tooltip.Provider delay={250}>
      <main className="bento-layout" aria-label="Base UI components">
        <BentoGrid label="Buttons and form blocks" items={featured} />
        <BentoGrid label="Showcase effects" items={effects} />
        <BentoGrid label="Component examples" items={components} />
      </main>
      <ToastStack />
    </Tooltip.Provider>
  </Toast.Provider>,
);
