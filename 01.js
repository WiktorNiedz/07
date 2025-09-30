function przedstawsie(imie,wiek){
console.log('witaj '+imie+' masz '+wiek+' lata');
}
function obliczpole(dlugosc,szerokosc){
return dlugosc*szerokosc;
}
function pelnoletnosc(wiek){
    if(wiek>18){
        return true;
    }
    else return false;
}
function email(imie,nazwisko,domena){
    console.log(imie,nazwisko,domena);
}
console.log(email('szymon','kawka','.com'))
console.log(pelnoletnosc(23))
console.log('pole: '+obliczpole(23,21))
console.log(przedstawsie('wiktor',23));
