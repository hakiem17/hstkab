// DATA NYATA HST — sumber: Wikipedia / BPS HST Dalam Angka, dan data yang
// sudah diverifikasi Kiem. Jangan tambahkan angka tanpa sumber.
// Bupati: Samsul Rizal, Wakil Bupati: Gusti Rosyadi Elmi, mulai 20 Feb 2025.

export const stats = [
  { value: "11", label: "Kecamatan" },
  { value: "161", label: "Desa" },
  { value: "8", label: "Kelurahan" },
  { value: "272.140", label: "Penduduk (30 Jun 2025)" },
];

export const layanan = [
  {
    id: "opendata",
    title: "Open Data HST",
    desc: "Portal Satu Data Kabupaten Hulu Sungai Tengah. 301 dataset dari 34 instansi.",
    url: "https://opendata.hstkab.go.id",
  },
  {
    id: "sikentas",
    title: "SIKENTAS",
    desc: "Sistem Kendali Pengentasan Kemiskinan Berbasis DTSEN, dikelola DiskominfoSP HST.",
    url: "https://sikentas.hstkab.go.id/",
  },
  {
    id: "portal",
    title: "Portal Resmi Pemkab HST",
    desc: "Berita, pengumuman, dan layanan Organisasi Perangkat Daerah Pemkab HST.",
    url: "https://hstkab.go.id",
  },
  {
    id: "mcp",
    title: "MCP Server Open Data",
    desc: "Endpoint MCP Streamable HTTP untuk mengakses data terbuka HST. 6 MCP Tools.",
    url: "https://opendata.hstkab.go.id/mcp",
  },
];

// Jumlah desa/kelurahan per kecamatan — BPS HST Dalam Angka 2020.
// Total: 161 desa + 8 kelurahan = 169.
export const kecamatan = [
  { name: "Barabai", desa: 12, kelurahan: 6, ibukota: "Barabai" },
  { name: "Batang Alai Selatan", desa: 18, kelurahan: 1, ibukota: "Birayang" },
  { name: "Batang Alai Timur", desa: 11, kelurahan: 0, ibukota: "Tandilang" },
  { name: "Batang Alai Utara", desa: 14, kelurahan: 0, ibukota: "Ilung" },
  { name: "Batu Benawa", desa: 14, kelurahan: 0, ibukota: "Pagat" },
  { name: "Hantakan", desa: 12, kelurahan: 0, ibukota: "Hantakan" },
  { name: "Haruyan", desa: 17, kelurahan: 0, ibukota: "Haruyan" },
  { name: "Labuan Amas Selatan", desa: 17, kelurahan: 1, ibukota: "Pantai Hambawang Timur" },
  { name: "Labuan Amas Utara", desa: 16, kelurahan: 0, ibukota: "Kasarangan" },
  { name: "Limpasu", desa: 9, kelurahan: 0, ibukota: "Limpasu" },
  { name: "Pandawan", desa: 21, kelurahan: 0, ibukota: "Pandawan" },
];

export const openData = [
  { value: "301", label: "Dataset tersedia" },
  { value: "34", label: "Instansi pemerintah" },
  { value: "6", label: "MCP Tools" },
];
