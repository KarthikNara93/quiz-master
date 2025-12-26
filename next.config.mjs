// //version1
// // /** @type {import('next').NextConfig} */
// // const nextConfig = {
// //   typescript: { ignoreBuildErrors: true },
// //   images: { unoptimized: true }
// // }

// // export default nextConfig
// //version2
// // export default {
// //   experimental: {
// //     serverComponentsExternalPackages: [], // Prevent external package deserialization in RSC
// //   },
// //   serverRuntimeConfig: {
// //     maxDuration: 10, // Enforce 10-second timeout on Server Actions
// //   },
// //   headers: async () => [
// //     {
// //       source: '/api/:path*',
// //       headers: [
// //         {
// //           key: 'X-Content-Type-Options',
// //           value: 'nosniff',
// //         },
// //         {
// //           key: 'X-Frame-Options',
// //           value: 'DENY',
// //         },
// //         {
// //           key: 'Content-Security-Policy',
// //           value: "default-src 'self'; script-src 'self'",
// //         },
// //       ],
// //     },
// //   ],
// // };
// //version3
// // next.config.mjs

// const nextConfig = {
//   serverExternalPackages: [],
//   experimental: {
//     turbopack: {
//       root: './',


//     },
//   },

//   async headers() {
//     return [
//       {
//         source: '/(.*)',
//         headers: [
//           { key: 'X-Content-Type-Options', value: 'nosniff' },
//           { key: 'X-Frame-Options', value: 'DENY' },
//           { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
//         ],
//       },
//     ];
//   },
// };

// export default nextConfig;
// next.config.mjs
const nextConfig = {
  serverExternalPackages: [],

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
