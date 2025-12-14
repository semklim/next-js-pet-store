export default function PetDetailLoading() {
  return (
    <div className="container mx-auto flex min-h-[50vh] items-center justify-center">
      <div className="space-y-4 text-center">
        <div
          className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
          role="status"
        >
          <span className="sr-only">Loading...</span>
        </div>
        <p className="text-sm text-muted-foreground">Loading pet information...</p>
      </div>
    </div>
  );
}
