/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // The Tools section was replaced by Apps (/apps). Apps is hidden until
      // Forks and Prosody are ready; its code under src/app/apps is kept, and
      // removing the two /apps lines brings it back. Old Tools links go home.
      { source: '/tools', destination: '/', permanent: false },
      { source: '/tools/:path*', destination: '/', permanent: false },
      { source: '/apps', destination: '/', permanent: false },
      { source: '/apps/:path*', destination: '/', permanent: false },
      // Academic Portal is retired. Login, signup, password reset and admin
      // stay reachable because SSO for external apps and emails use them.
      { source: '/academic-portal', destination: '/', permanent: false },
      { source: '/academic-portal/dashboard', destination: '/', permanent: false },
      { source: '/academic-portal/clusters', destination: '/', permanent: false },
      { source: '/academic-portal/runway', destination: '/', permanent: false },
      { source: '/academic-portal/debug-session', destination: '/', permanent: false },
    ];
  },
};

module.exports = nextConfig;
