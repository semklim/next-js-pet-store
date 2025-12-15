import { Loader2Icon } from 'lucide-react';

export default function PetDetailLoading() {
  return (
    <div className="container mx-auto flex min-h-[50vh] items-center justify-center">
      <div className="space-y-4 text-center">
        <div
          className="inline-block animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
          role="status"
        >
          <Loader2Icon className="size-10" />
        </div>
      </div>
    </div>
  );
}
