
// Методы запросов GET, POST, PUT, PATCH, DELETE

// GET - запрос на получения данных
// POST - запрос который отправляет данные
// PUT  - Запрос на изменения всех данных
// PATCH - запрос на изменение определенных данных
// DELETE - запрос на удаления данных

// function getUsers() {
//     fetch('https://jsonplaceholder.typicode.com/users')
//     .then((data) => data.json())
//     .then((res) => console.log(res))
//     .catch((err) => console.error(err))
// }
// getUsers()

async function getUsers2() {
    let list  = document.createElement('div')
    list.classList.add('list')
    try {
        let data = await fetch('https://jsonplaceholder.typicode.com/comments')
        let res = await data.json()
        res.forEach((item) => {
            let { name, email, body } = item
            let title = document.createElement('h3')
            let mail  = document.createElement('a')
            let content  = document.createElement('p')
            let box = document.createElement('div')
            
            box.classList.add('box')
            
            title.textContent = `Имя: ${name}`
            mail.textContent  = `Почта: ${email}`
            mail.href = email
            mail.style.color = 'wheat' 
            content.textContent = `Коммент: ${body}`
            
            box.append(title,mail,content)
            list.append(box)
        })
        document.body.append(list)
    } catch (error) {
        console.log(error);
    }
}
getUsers2()