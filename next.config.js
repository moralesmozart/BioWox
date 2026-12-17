/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

// Project site: https://moralesmozart.github.io/BioWox/
// Set only in the Pages workflow so local `next dev` stays at /.
if (process.env.GITHUB_PAGES === 'true') {
  nextConfig.basePath = '/BioWox';
  nextConfig.assetPrefix = '/BioWox';
}

module.exports = nextConfig;
