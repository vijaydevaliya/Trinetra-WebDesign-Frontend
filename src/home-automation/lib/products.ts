// The highlighted products. Text and photos come from the live catalog API at build time,
// so edits in the Trinetra admin panel show up on the next build. FALLBACK is used if the API is down.

export type StoryKey = 'doorbell' | 'lock' | 'motion' | 'light' | 'panel' | 'plug' | 'cabinet';

export type Product = {
  id: string;
  key: StoryKey;
  title: string;
  category: string;
  description: string;
  image: string;
  short: string;
  time: string;
  heading: string;
  body: string;
};

type ApiProduct = { _id: string; title: string; category: string; description: string; images: string[] };

const FALLBACK: Record<string, Omit<ApiProduct, '_id'>> = {
  '6aad1bc02d4e6f8e7a7385e0': {
    title: 'Smart Face Recognition Lock-1',
    category: 'Security',
    description: 'Fast 0.3s face unlock with wide-angle infrared camera. Works in complete darkness.',
    images: ['https://res.cloudinary.com/didfbnxyx/image/upload/v1789826460/trinetra/products/n8uaqv3f2jhxsa1rehgz.webp'],
  },
  '6aad1bc02d4e6f8e7a7385e6': {
    title: 'Smart Lock for Cabinet',
    category: 'Security',
    description: 'Compact electromechanical lock for cabinets with RFID & app control.',
    images: ['https://res.cloudinary.com/didfbnxyx/image/upload/v1789826464/trinetra/products/b1ax5nrjkfkei4qebqfy.webp'],
  },
  '6aad1bc02d4e6f8e7a7385f4': {
    title: 'USB Enabled WiFi Video Doorbell',
    category: 'Security',
    description: '1080p HD video doorbell with two-way audio & motion alerts. USB-powered for simple installs.',
    images: ['https://res.cloudinary.com/didfbnxyx/image/upload/v1789826472/trinetra/products/z130zhtyjqguy8us0wih.webp'],
  },
  '6aad1bc02d4e6f8e7a7385de': {
    title: 'Smart Face Recognition Lock',
    category: 'Security',
    description: '3D face recognition with liveness detection for accurate, spoof-proof entry access.',
    images: ['https://res.cloudinary.com/didfbnxyx/image/upload/v1789826459/trinetra/products/jk99ltdo8tmta4is7tea.webp'],
  },
  '6aad1bbf2d4e6f8e7a7385ce': {
    title: 'Microwave Motion Sensor',
    category: 'Sensors',
    description: 'High-sensitivity microwave radar sensor for through-wall detection. Ideal for corridors and staircases.',
    images: ['https://res.cloudinary.com/didfbnxyx/image/upload/v1789826449/trinetra/products/kq4rvmumo5zflmuhpysw.webp'],
  },
  '6aad1bc02d4e6f8e7a7385ea': {
    title: 'Smart Panel Light',
    category: 'Lighting',
    description: 'Ultra-slim 40W smart panel with CCT tuning and dimming. Uniform backlit glow for false ceilings.',
    images: ['https://res.cloudinary.com/didfbnxyx/image/upload/v1789826466/trinetra/products/k25roaedfqgvta6kfumk.webp'],
  },
  '6aad1bc02d4e6f8e7a7385f2': {
    title: 'Standard Touch Screen Panel',
    category: 'Hub',
    description: '4-inch wall-mounted touch panel for scene, lighting & climate control.',
    images: ['https://res.cloudinary.com/didfbnxyx/image/upload/v1789826471/trinetra/products/fe3kcyli59sznl2rmq4m.webp'],
  },
  '6aad1bc02d4e6f8e7a7385ec': {
    title: 'Smart Plug 16A',
    category: 'Switches',
    description: '240V AC, 50/60Hz smart plug with energy monitoring. Suitable for heavy appliances.',
    images: ['https://res.cloudinary.com/didfbnxyx/image/upload/v1789826468/trinetra/products/m9oz1onolpnfqnhxxh8h.webp'],
  },
};

const STORY: Omit<Product, 'title' | 'category' | 'description' | 'image'>[] = [
  {
    id: '6aad1bc02d4e6f8e7a7385f4',
    key: 'doorbell',
    short: 'Video Doorbell',
    time: '7:42 PM',
    heading: 'See who is at the door before you open it.',
    body: 'A guest presses the bell and your phone shows them in 1080p HD. Talk to them through two-way audio, and get an alert whenever someone walks up to the door.',
  },
  {
    id: '6aad1bc02d4e6f8e7a7385e0',
    key: 'lock',
    short: 'Face Recognition Lock-1',
    time: '7:45 PM',
    heading: 'The door opens for your face.',
    body: 'Face unlock in 0.3 seconds. A wide-angle infrared camera recognises family even in complete darkness.',
  },
  {
    id: '6aad1bbf2d4e6f8e7a7385ce',
    key: 'motion',
    short: 'Motion Sensor',
    time: '7:45 PM',
    heading: 'The corridor lights itself.',
    body: 'A microwave radar sensor notices you walking in and turns the corridor lights on. It suits corridors and staircases, where you never want to hunt for a switch.',
  },
  {
    id: '6aad1bc02d4e6f8e7a7385ea',
    key: 'light',
    short: 'Smart Panel Light',
    time: '7:46 PM',
    heading: 'Light that matches the hour.',
    body: 'Ultra-slim panels with dimming and colour-temperature tuning: crisp white while you work, warm and low for the evening.',
  },
  {
    id: '6aad1bc02d4e6f8e7a7385f2',
    key: 'panel',
    short: 'Touch Screen Panel',
    time: '7:50 PM',
    heading: 'One tap sets the whole home.',
    body: 'A 4-inch wall panel for scenes, lighting and climate. Tap a scene such as Welcome, Movie or Night, and every connected device follows.',
  },
  {
    id: '6aad1bc02d4e6f8e7a7385ec',
    key: 'plug',
    short: 'Smart Plug 16A',
    time: '6:30 AM',
    heading: 'Heavy appliances, under control.',
    body: 'A 240V, 16A smart plug for geysers, ACs and other heavy appliances, with energy monitoring.',
  },
  {
    id: '6aad1bc02d4e6f8e7a7385e6',
    key: 'cabinet',
    short: 'Smart Lock for Cabinet',
    time: '10:30 PM',
    heading: 'Private things stay private.',
    body: 'A compact electromechanical lock for cabinets and drawers. Open it with an RFID card or from the app.',
  },
];

export async function getProducts(): Promise<Product[]> {
  const live: Record<string, ApiProduct> = {};
  try {
    const res = await fetch('https://trinetratechnoworld.com/api/products?page=1&limit=100', {
      cache: 'force-cache',
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const data = (await res.json()) as { items?: ApiProduct[] };
      for (const p of data.items ?? []) live[p._id] = p;
    }
  } catch {
    // API unreachable during build: use the fallback copy below.
  }
  return STORY.map((s) => {
    const p = live[s.id] ?? { _id: s.id, ...FALLBACK[s.id] };
    return {
      ...s,
      title: p.title,
      category: p.category,
      description: p.description,
      image: p.images?.[0] ?? FALLBACK[s.id].images[0],
    };
  });
}
