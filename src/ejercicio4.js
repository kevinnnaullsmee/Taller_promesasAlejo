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
        reject("Error: La cocina tuvo un problema al cocinar el pedido");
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

async function procesarPedido() {
  console.log("Inicio del proceso");
  try {
    const recibido = await tomarPedido();
    console.log(recibido);

    const enPreparacion = await prepararPedido();
    console.log(enPreparacion);

    const entregado = await entregarPedido();
    console.log(entregado);

    console.log("Fin del proceso");
  } catch (error) {
    console.log(error);
    console.log("Fin del proceso hay un error");
  }
}

procesarPedido();
