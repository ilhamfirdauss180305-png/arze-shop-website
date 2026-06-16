function pesan(jasa){

let nomor = "6283173612480";

let text =
"Halo ARZE SHOP!%0A%0ASaya membutuhkan jasa membuat:%0A" +
jasa +
"%0A%0AMohon informasi lebih lanjut.";

window.open(
`https://wa.me/${nomor}?text=${text}`,
'_blank'
);

}