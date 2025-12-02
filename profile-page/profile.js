function changePage(page, event) {
    event.preventDefault(); //a tag a com href ja leva para outra pagina antes de executar a função
    //entao uso # no href e preventDefault() para que previna contra esse tipo de evento

    let sections = document.querySelectorAll('main section'); //pega todas as sections dentro de main

    sections.forEach(sec => sec.style.display = 'none') // esconde todas

    switch (page) {
        case 'about':
            document.querySelector('.about').style.display = 'flex';
            break;
        case 'project':
            document.querySelector('.about-project').style.display = 'flex';
            break;
        case 'thanks':
            document.querySelector('.thanks').style.display = 'flex';
            break;
        default:
            alert('Página não encontrada');
    }
}