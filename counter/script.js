let sayac = 0;

document.addEventListener('DOMContentLoaded', function() {
    
    const gostergeElementi = document.getElementById('sayacGosterge');
    const artiriciButon = document.getElementById('artirButon');
    
    artiriciButon.addEventListener('click', function() {
        
        sayac++;
        
        gostergeElementi.textContent = sayac;
    });
    
});