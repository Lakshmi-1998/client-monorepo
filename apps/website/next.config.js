//@ts-check


const { composePlugins, withNx } = require('@nx/next');

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  // Use this to set Nx-specific options
  // See: https://nx.dev/recipes/next/next-config-setup
  nx: {},
     transpilePackages: [
    '@corpcare/shared-ui',
    '@corpcare/shared-api',
  ],
    images: {
   remotePatterns: [
      {
        protocol: 'https',
        hostname: 'corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
    ],
    unoptimized: true,
  },
  //  output: "export" ,
   typescript: {
    ignoreBuildErrors: true,
  },
};

const plugins = [
  // Add more Next.js plugins to this list if needed.
  withNx,
];

module.exports = composePlugins(...plugins)(nextConfig);
