const GOHUB_PAKET = {
  BASIC: { nama: "Basic", maxProduk: 12, logoToko: false, banner: false, tema: false },
  PRO: { nama: "Pro", maxProduk: 24, logoToko: true, banner: false, tema: false },
  PREMIUM: { nama: "Premium", maxProduk: 999999, logoToko: true, banner: true, tema: true }
};

function getPaketConfig(namaPaket){
  namaPaket = String(namaPaket || "BASIC").toUpperCase();
  if(GOHUB_PAKET[namaPaket]){ return GOHUB_PAKET[namaPaket]; }
  return GOHUB_PAKET.BASIC;
}