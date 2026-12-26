const accents = {
  indigo: { badge: 'bg-indigo-100 text-indigo-500', title: 'text-indigo-500' },
  green: { badge: 'bg-green-100 text-green-500', title: 'text-green-500' },
  red: { badge: 'bg-red-100 text-red-500', title: 'text-red-500' },
};

export type FeatureCardAccent = keyof typeof accents;

type FeatureCardProps = {
  accent: FeatureCardAccent;
  title: string;
  description: string;
};

export function FeatureCard({ accent, title, description }: FeatureCardProps) {
  const { badge, title: titleColor } = accents[accent];

  return (
    <div className='p-8'>
      <div
        className={`flex h-16 w-16 items-center justify-center rounded-full shadow-2xl ${badge}`}
      >
        <svg
          xmlns='http://www.w3.org/2000/svg'
          className='h-8 w-8'
          viewBox='0 0 20 20'
          fill='currentColor'
          aria-hidden='true'
        >
          <path
            fillRule='evenodd'
            d='M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z'
            clipRule='evenodd'
          />
        </svg>
      </div>
      <h2 className={`mt-6 mb-3 font-medium uppercase ${titleColor}`}>
        {title}
      </h2>
      <p className='mb-3 text-sm font-light text-gray-500'>{description}</p>
    </div>
  );
}
