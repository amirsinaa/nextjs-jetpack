import type { SampleCardProps } from '@/modules/styling/types/sample-card-props';

export function TailwindCard({ title, text, action }: SampleCardProps) {
  return (
    <div className='bg-sage p-6'>
      <h3 className='font-heading text-2xl font-bold'>{title}</h3>
      <p className='mt-1'>{text}</p>
      <button
        type='button'
        className='mt-5 inline-flex h-11 cursor-pointer items-center justify-center bg-ink px-5 font-bold text-paper transition-colors hover:bg-pine'
      >
        {action}
      </button>
    </div>
  );
}
