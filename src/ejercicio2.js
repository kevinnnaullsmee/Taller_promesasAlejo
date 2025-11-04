function tomarPedido() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Pedido recibido");
    }, 1000); 
  });
}

function prepararPedido() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const falla = Math.random() < 0.3;
      if (falla) {
        reject("Error: se quemo el producto :c");
      } else {
        resolve("Pedido en preparación");
      }
    }, 2000);
  });
}

function entregarPedido() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Pedido entregado al cliente");
    }, 1500);
  });
}

tomarPedido()
  .then((mensaje) => {
    console.log(mensaje);
    return prepararPedido(); 
  })
  .then((mensaje) => {
    console.log(mensaje);
    return entregarPedido(); 
  })
  .then((mensaje) => {
    console.log(mensaje);
  })
  .catch((error) => {
    console.log(error);
  });
