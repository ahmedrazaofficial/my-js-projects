// CRUD operations
// C - Create / POST - Database ma new entry create 
// R - Read / GET - Data arha h database sa aur show horha h
// U - Update / PUT - Data ko update krna
// D - Delete / DELETE - Data ko delete krna


// POST
// const res_post = await fetch("https://jsonplaceholder.typicode.com/posts", {
//     method: "POST",
//     body: JSON.stringify({
//         userId: 10,
//         id: 101,
//         title: 'at nam consequatur ea labore ea harum',
//         body: 'cupiditate quo est a modi nesciunt soluta\n' +
//             'ipsa voluptas error itaque dicta in\n' +
//             'autem qui minus magnam et distinctio eum\n' +
//             'accusamus ratione error aut'
//     })
// })
// if (res_post.ok) {
//     const data = await res_post.json()
//     console.log(data);
// } else {
//     console.error("Failed!");
// }

// GET
// const res_get = await fetch("https://jsonplaceholder.typicode.com/posts", {
//     method: "GET"
// })
// if (res_get.ok) {
//     const data = await res_get.json()
//     console.log(data);
// } else {
//     console.error("Failed!");
// }


// GET by ID - Kisi 1 entry ko get krne k lie
// const res_get_id = await fetch("https://jsonplaceholder.typicode.com/posts/100", {
//     method: "GET"
// })
// if (res_get_id.ok) {
//     const data = await res_get_id.json()
//     console.log(data);
// } else {
//     console.error("Failed!");
// // }


// PUT
// const res_put = await fetch("https://jsonplaceholder.typicode.com/posts/100", {
//     method: "PUT",
//     body: JSON.stringify({
//         name: "John Doe"
//     })
// })
// if (res_put.ok) {
//     const data = await res_put.json()
//     console.log(data);
// } else {
//     console.error("Failed!");
// }


// DELETE
const res_delete = await fetch("https://jsonplaceholder.typicode.com/posts/100", {
    method: "DELETE"
})
if (res_delete.ok) {
    const data = await res_delete.json()
    console.log(data);
} else {
    console.error("Failed!");
}