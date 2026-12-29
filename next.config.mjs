// O ATS Inteligente mudou para veigasoftwares.com.br/ats. Este endereço só encaminha as visitas.
export default {
  async redirects() {
    return [{ source: '/:path*', destination: 'https://www.veigasoftwares.com.br/ats/', permanent: true }];
  },
};
