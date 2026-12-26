import type { Product, StoryKey } from '../lib/products';
import Entrance from './story/Entrance';
import Senses from './story/Senses';
import Responds from './story/Responds';
import Routine from './story/Routine';
import Storage from './story/Storage';

/* The Keus-style scroll stories, one per part of the home. Each one is a pinned,
   scroll-driven scene (see components/story/ScrollStory.tsx). */
export default function Scenes({ products }: { products: Product[] }) {
  const p = (k: StoryKey) => products.find((x) => x.key === k);
  return (
    <div id="evening">
      <section className="bg-white px-4 py-24 text-center sm:px-6 lg:py-32 [&>*]:mx-auto [&>*]:max-w-4xl" aria-labelledby="evening-title">
        <p data-reveal className="text-xs font-medium uppercase tracking-[0.32em] text-brand-700">One evening at home</p>
        <h2 id="evening-title" data-reveal className="mt-5 font-serif text-4xl leading-tight text-navy-950 sm:text-5xl">
          It starts before you reach the door.
        </h2>
        <p data-reveal className="mx-auto mt-6 max-w-2xl text-navy-950/75">
          Seven Trinetra devices, one home. Scroll on, and watch each one do its job.
        </p>
      </section>

      <Entrance doorbell={p('doorbell')} lock={p('lock')} />
      <Senses motion={p('motion')} light={p('light')} />
      <Responds panel={p('panel')} />
      <Storage cabinet={p('cabinet')} />
      <Routine plug={p('plug')} />
    </div>
  );
}
