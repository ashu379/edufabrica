import { dirname } from 'path';
import { fileURLToPath } from 'url';

const nextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  outputFileTracingRoot: dirname(fileURLToPath(import.meta.url)),
};

export default nextConfig;