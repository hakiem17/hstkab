// DATA NYATA HST — sumber: Wikipedia / BPS HST Dalam Angka, dan data yang
// sudah diverifikasi Kiem. Foto di bawah ini foto ilustrasi pegunungan /
// hutan tropis dari Unsplash, BUKAN foto resmi Pemkab — ganti dengan foto
// resmi Pemkab HST saat tersedia. Jangan tambahkan angka tanpa sumber.

export const heroPhoto =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop";
export const forestPhoto =
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200&auto=format&fit=crop";
export const dataPhoto =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop";
export const buildingPhoto =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop";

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
    photo: dataPhoto,
  },
  {
    id: "sikentas",
    title: "SIKENTAS",
    desc: "Sistem Kendali Pengentasan Kemiskinan Berbasis DTSEN, dikelola DiskominfoSP HST.",
    url: "https://sikentas.hstkab.go.id/",
    photo: forestPhoto,
  },
  {
    id: "portal",
    title: "Portal Resmi Pemkab HST",
    desc: "Berita, pengumuman, dan layanan Organisasi Perangkat Daerah Pemkab HST.",
    url: "https://hstkab.go.id",
    photo: buildingPhoto,
  },
  {
    id: "mcp",
    title: "MCP Server Open Data",
    desc: "Endpoint MCP Streamable HTTP untuk mengakses data terbuka HST. 6 MCP Tools.",
    url: "https://opendata.hstkab.go.id/mcp",
    photo: dataPhoto,
  },
];

export const prinsip = [
  {
    id: "satu-data",
    title: "Satu Data",
    desc: "Satu data HST untuk semua layanan, dikelola DiskominfoSP sebagai Walidata.",
  },
  {
    id: "layanan-digital",
    title: "Layanan Digital",
    desc: "Layanan Pemkab yang bisa diakses daring, dari Open Data sampai SIKENTAS.",
  },
  {
    id: "transparan",
    title: "Transparan",
    desc: "Data terbuka 301 dataset dari 34 instansi, bisa diakses publik.",
  },
  {
    id: "murakata",
    title: "Bumi Murakata",
    desc: "Mufakat, rakat, sa'iya sa'kata — melayani 11 kecamatan, 161 desa dan 8 kelurahan.",
  },
];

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
