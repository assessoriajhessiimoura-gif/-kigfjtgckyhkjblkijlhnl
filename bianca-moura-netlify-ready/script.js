function send(){
 let p = document.getElementById('proc').value;
 let url = 'https://wa.me/553191028853?text=' + encodeURIComponent('Olá Bianca! Quero agendar esse procedimento: ' + p);
 window.open(url,'_blank');
}
