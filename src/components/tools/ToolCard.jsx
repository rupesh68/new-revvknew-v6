import Image from 'next/image';

import { Link } from '@/features/i18n/navigation';
import { imageOf } from './tool-meta';

export default function ToolCard({ tool }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group flex h-full flex-col gap-4 rounded-xl bg-muted p-5 transition duration-200 outline-none hover:-translate-y-1 hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transform-none"
    >
      <Image
        src={imageOf(tool)}
        alt=""
        width={56}
        height={56}
        className="size-14 transition-transform duration-200 group-hover:scale-110 motion-reduce:transform-none"
      />
      <span className="space-y-1.5">
        <span className="block text-lg font-semibold text-foreground">{tool.name}</span>
        <span className="line-clamp-2 block text-sm text-muted-foreground">{tool.info}</span>
      </span>
    </Link>
  );
}
