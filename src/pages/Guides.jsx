import { useParams } from 'react-router-dom';
import { Link } from '../components/Link';

import { PageHero, useTitle } from '../components/ui';
import { GUIDES, inline } from '../lib/guides';
import { NotFound } from './Pages';

const DATE = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

/** Text with [words](/path) links turned into router links. */
function Text({ children }) {
  return inline(children).map((t, i) => (typeof t === 'string' ? t : <Link key={i} to={t.href}>{t.text}</Link>));
}

function Block({ block }) {
  if (typeof block === 'string') return <p><Text>{block}</Text></p>;
  const List = block.ol ? 'ol' : 'ul';
  return <List>{(block.ol ?? block.ul).map((x) => <li key={x}><Text>{x}</Text></li>)}</List>;
}

/** /guides  Every guide, with its summary. */
export function GuideList() {
  useTitle('Study and placement guides');
  return (
    <>
      <PageHero eyebrow="Guides" title="Study and placement guides" sub="Written for this site: how to study from previous papers, work out your SGPA and attendance, and prepare for placements and interviews." />
      <section className="section tight">
        <div className="wrap narrow guide-list">
          {GUIDES.map((g) => (
            <Link key={g.id} to={`/guides/${g.id}`} className="card pad guide-card">
              <h2>{g.title}</h2>
              <p className="muted">{g.description}</p>
              <span className="card-cta">Read the guide <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

/** /guides/:id  One guide. */
export function Guide() {
  const { id } = useParams();
  const g = GUIDES.find((x) => x.id === id);
  useTitle(g ? g.title : 'Page not found', { noindex: !g });
  if (!g) return <NotFound />;
  const others = GUIDES.filter((x) => x.id !== g.id);
  return (
    <>
      <PageHero eyebrow={<Link to="/guides" className="crumb">← All guides</Link>} title={g.title} sub={g.intro} />
      <section className="section tight">
        <article className="wrap narrow page-text guide">
          <p className="muted">By OU All In One · Updated {DATE.format(new Date(g.updated))}</p>
          {g.sections.map(([h, blocks]) => (
            <section key={h}>
              <h2>{h}</h2>
              {blocks.map((b, i) => <Block key={i} block={b} />)}
            </section>
          ))}
          <h2>More guides</h2>
          <ul>
            {others.map((x) => <li key={x.id}><Link to={`/guides/${x.id}`}>{x.title}</Link></li>)}
          </ul>
        </article>
      </section>
    </>
  );
}
