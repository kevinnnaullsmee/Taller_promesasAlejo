function getUsers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["User1", "User2"]);
    }, 2000); 
  });
}

function getPosts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["Publi1", "Publi2"]);
    }, 3000);
  });
}

Promise.all([getUsers(), getPosts()])
  .then((resultados) => {
    const usuarios = resultados[0];
    const publicaciones = resultados[1];

    console.log("Usuarios y publicaciones cargados correctamente");
    console.log("Usuarios:", usuarios);
    console.log("Publicaciones:", publicaciones);
  })
  .catch((error) => {
    console.log("Ocurrió un error:", error);
  });
