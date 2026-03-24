interface FooterProps {
  version: string;
  lastUpdated: string;
}

export default function Footer({ version, lastUpdated }: FooterProps) {
  return (
    <footer className="border-t border-gray-200 bg-white mt-16">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-gray-500">
          Version {version} &middot; Last updated {lastUpdated}
        </p>
      </div>
    </footer>
  );
}
