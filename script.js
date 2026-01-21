const inputField = document.getElementById('myInput');
const actionButton = document.getElementById('myButton');

actionButton.addEventListener('click', () => {
    actionButton.textContent = inputField.value;
  });





  const imageElement = document.getElementById('myImage');
  imageElement.src = "https://www.google.com/search?sca_esv=c889e3cf512c13a4&sxsrf=ANbL-n4_lH0HccNJSZLCKs3EyWkzA1o35g:1768742184359&udm=2&fbs=ADc_l-ZYEuEav9ZCPxeSeGUObibI9oBIBLBC4Y0Y3inj3Do96V8RzoMn8UU7xrFdaApd3GhhELkk3LPGctxtQPdBkYEo04Amuv5gymVshO2A8fu6PO3COMF-SkY_GJfFLoqyEsCn_N2wJ8kiP8SoaRkZ5hg3pfa-PlWYV_lFz_2YC9HKLll1iJoYfJyLS4AD3m2LvrAsogzKpUdlNRbRfg6PTT3lyj87zaGefAzTYfvzmclKw6BuK8rttQ25ekvmmWqrMrK97quV&q=foto&sa=X&ved=2ahUKEwj08uOMlpWSAxXKVEEAHb7wLi8QtKgLegQIIRAB&biw=1536&bih=695&dpr=1.25&aic=0#vhid=fxbH1HNEAdrLXM&vssid=mosaic";






  const link = document.getElementById('myLink');
  const img = document.getElementById('linkImage');

  link.href = "https://www.wikipedia.org";
  img.scr = "https://upload.wikimedia.org/wikipedia/commons/f/f0/Wikipedia-logo-de.png";   






  const list = document.getElementById('myList');
  
  // Отримуємо доступ до першого елемента
  const firstItem = list.firstElementChild;

  // Змінюємо його вміст
  if (firstItem) {
    firstItem.textContent = "Оновлений перший елемент";
  }