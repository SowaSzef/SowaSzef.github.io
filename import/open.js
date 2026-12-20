const params=new URLSearchParams(location.search)
const info=document.querySelector('#info')
const openApp=document.querySelector('#open')
const copy=document.querySelector('#copy')
const target=params.get('target')??'meal'
if(!params.has('item')||!['meal','favorites'].includes(target)||params.getAll('target').length>1||location.href.length>32000){
 info.textContent='Brakuje danych lub adres jest nieprawidłowy. Poproś o nowy link.'
}else{
 const link='kcal://import'+location.search
 openApp.href=link
 openApp.hidden=copy.hidden=false
 if(target==='favorites')info.textContent='Zapis do Ulubionych wymaga Kcal 0.13 lub nowszej. Sprawdź, czy formularz ma tytuł „Import do Ulubionych”.'
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(link);copy.textContent='Skopiowano'}
  catch{
   const box=document.querySelector('textarea')
   box.hidden=false
   box.value=link
   box.select()
  }
 }
}
